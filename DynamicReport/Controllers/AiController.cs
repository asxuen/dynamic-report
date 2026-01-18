using System.Data;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using DynamicReport.Application.Ai;
using DynamicReport.Application.Query;
using DynamicReport.Application.Validation;
using DynamicReport.Contracts;
using DynamicReport.Domain.Dsl;
using DynamicReport.Infrastructure.Database.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using SqlSugar;

namespace DynamicReport.Controllers;

[ApiController]
[Route("api/ai")]
public sealed class AiController : ControllerBase
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNameCaseInsensitive = true
    };

    private const string DefaultSystemPrompt =
        "你是低代码报表引擎的 DSL 生成器。只返回一个 JSON 对象，不要输出任何 Markdown 或解释文字。";

    private const string DslSchemaSummary =
        "DSL 结构摘要:\n" +
        "- reportId: string, title: string?, globalParams: [{ key, type, defaultValue }]\n" +
        "- datasets: [{ id, dataSourceKey, mainTable:{name,alias}, joins:[{tableName,alias,joinType,on:[{left,operator,right}]}], " +
        "queryLogic:{filters:[{field,operator,value}], groupBy:[string], orderBy:[{field,type}]}, " +
        "fields:[{source,alias,dataType}] }]\n" +
        "- components: [{ id, type, title, layout:{x,y,w,h}, dataBinding:{datasetId,mappings:{key:value}} }]\n" +
        "规则:\n" +
        "- 只输出一个 JSON 对象。\n" +
        "- 组件必须引用已存在的 datasetId。\n" +
        "- layout.w 取值 1-12，layout.h >= 1。\n" +
        "- 细节不明确时可使用合理占位，但保持字段一致性。";

    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IOptionsSnapshot<AiProxyOptions> _options;
    private readonly ISqlSugarClient _configDb;
    private readonly IQueryExecutor _executor;

    public AiController(
        IHttpClientFactory httpClientFactory,
        IOptionsSnapshot<AiProxyOptions> options,
        ISqlSugarClient configDb,
        IQueryExecutor executor)
    {
        _httpClientFactory = httpClientFactory;
        _options = options;
        _configDb = configDb;
        _executor = executor;
    }

    [HttpPost("generate-dsl")]
    public async Task<ActionResult<AiGenerateDslResponse>> GenerateDsl(
        [FromBody] AiGenerateDslRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Context))
        {
            return BadRequest(new { message = "Context is required." });
        }

        var result = await RequestDslAsync(
            request.Context.Trim(),
            request.Model,
            request.MaxTokens,
            request.Temperature,
            cancellationToken);

        return result.Error ?? Ok(result.Response);
    }

    [HttpPost("generate-report")]
    public async Task<ActionResult<AiGenerateReportResponse>> GenerateReport(
        [FromBody] AiGenerateReportRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Context))
        {
            return BadRequest(new { message = "Context is required." });
        }

        var result = await RequestDslAsync(
            request.Context.Trim(),
            request.Model,
            request.MaxTokens,
            request.Temperature,
            cancellationToken);

        if (result.Error is not null || result.Response is null)
        {
            return result.Error ?? StatusCode(500, new { message = "AI response is unavailable." });
        }

        if (!TryDeserializeDsl(result.Response.DslJson, out var report, out var dslError))
        {
            return BadRequest(new
            {
                message = "AI response is not valid report DSL JSON.",
                detail = dslError,
                dslJson = result.Response.DslJson
            });
        }

        var datasetId = string.IsNullOrWhiteSpace(request.DatasetId)
            ? report.Datasets.FirstOrDefault()?.Id
            : request.DatasetId;

        if (string.IsNullOrWhiteSpace(datasetId))
        {
            return BadRequest(new { message = "DatasetId is required when report has no datasets." });
        }

        var parameters = MergeParameters(report, request.Parameters ?? new Dictionary<string, object?>());
        var validationErrors = ReportDslValidator.Validate(report, datasetId, parameters);
        if (validationErrors.Count > 0)
        {
            return UnprocessableEntity(new
            {
                message = "Report validation failed.",
                errors = validationErrors,
                dslJson = result.Response.DslJson
            });
        }

        string? reportKey = null;
        if (request.Save)
        {
            reportKey = string.IsNullOrWhiteSpace(request.ReportKey)
                ? $"rpt_{Guid.NewGuid():N}"
                : request.ReportKey.Trim();

            if (!ReportDslValidator.IsKey(reportKey))
            {
                return BadRequest(new { message = "ReportKey format is invalid." });
            }

            var title = string.IsNullOrWhiteSpace(request.Title)
                ? report.Title ?? report.ReportId
                : request.Title.Trim();

            UpsertReportDefinition(reportKey, title, result.Response.DslJson, request.Version);
        }

        ReportExecutionResponse? preview = null;
        if (request.Preview)
        {
            var previewContext = new QueryContext
            {
                Report = report,
                DatasetId = datasetId,
                Parameters = parameters,
                PageNumber = request.PageNumber ?? 1,
                PageSize = request.PageSize ?? 20
            };

            try
            {
                var table = _executor.Execute(previewContext);
                preview = ToExecutionResponse(table);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Preview execution failed.", detail = ex.Message });
            }
        }

        return Ok(new AiGenerateReportResponse
        {
            Model = result.Response.Model,
            DslJson = result.Response.DslJson,
            ReportKey = reportKey,
            Preview = preview
        });
    }

    private async Task<(AiGenerateDslResponse? Response, ActionResult? Error)> RequestDslAsync(
        string context,
        string? modelOverride,
        int? maxTokensOverride,
        double? temperatureOverride,
        CancellationToken cancellationToken)
    {
        var options = _options.Value;
        if (string.IsNullOrWhiteSpace(options.ChatCompletionsUrl))
        {
            return (null, BadRequest(new { message = "AiProxy.ChatCompletionsUrl is not configured." }));
        }

        if (string.IsNullOrWhiteSpace(options.ApiKey))
        {
            return (null, BadRequest(new { message = "AiProxy.ApiKey is not configured." }));
        }

        var model = string.IsNullOrWhiteSpace(modelOverride) ? options.DefaultModel : modelOverride;
        if (string.IsNullOrWhiteSpace(model))
        {
            return (null, BadRequest(new { message = "Model is required." }));
        }

        var maxTokens = maxTokensOverride is > 0 ? maxTokensOverride.Value : options.MaxTokens;
        var temperature = temperatureOverride is >= 0 and <= 1
            ? temperatureOverride.Value
            : options.Temperature;

        var dataSourceHint = BuildDataSourceHint();
        var systemPrompt = BuildSystemPrompt(options, dataSourceHint);
        var messages = new List<OpenAiChatMessage>();
        if (!string.IsNullOrWhiteSpace(systemPrompt))
        {
            messages.Add(new OpenAiChatMessage
            {
                Role = "system",
                Content = systemPrompt
            });
        }

        messages.Add(new OpenAiChatMessage
        {
            Role = "user",
            Content = context
        });

        var payload = new OpenAiChatCompletionRequest
        {
            Model = model,
            Messages = messages,
            MaxTokens = maxTokens,
            Temperature = temperature
        };

        var httpClient = _httpClientFactory.CreateClient();
        using var httpRequest = new HttpRequestMessage(HttpMethod.Post, options.ChatCompletionsUrl)
        {
            Content = JsonContent.Create(payload)
        };
        httpRequest.Headers.Authorization = new AuthenticationHeaderValue("Bearer", options.ApiKey.Trim());

        using var response = await httpClient.SendAsync(httpRequest, cancellationToken);
        var responseBody = await response.Content.ReadAsStringAsync(cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            return (null, StatusCode((int)response.StatusCode, new
            {
                message = "AI Proxy request failed.",
                detail = responseBody
            }));
        }

        var completion = JsonSerializer.Deserialize<OpenAiChatCompletionResponse>(responseBody, JsonOptions);
        var content = completion?.Choices?.FirstOrDefault()?.Message?.Content;
        if (string.IsNullOrWhiteSpace(content))
        {
            return (null, StatusCode(502, new { message = "AI Proxy returned empty content." }));
        }

        var dslJson = ExtractJsonPayload(content);
        if (!TryParseJson(dslJson, out var parseError))
        {
            return (null, BadRequest(new
            {
                message = "AI response is not valid JSON.",
                detail = parseError,
                rawContent = content
            }));
        }

        return (new AiGenerateDslResponse
        {
            Model = model,
            DslJson = dslJson
        }, null);
    }

    private string BuildSystemPrompt(AiProxyOptions options, string? dataSourceHint)
    {
        var systemPrompt = string.IsNullOrWhiteSpace(options.SystemPrompt)
            ? DefaultSystemPrompt
            : options.SystemPrompt.Trim();

        var builder = new StringBuilder(systemPrompt);
        builder.AppendLine();
        builder.AppendLine();
        builder.AppendLine(DslSchemaSummary);

        if (!string.IsNullOrWhiteSpace(dataSourceHint))
        {
            builder.AppendLine();
            builder.AppendLine();
            builder.AppendLine(dataSourceHint);
        }

        return builder.ToString();
    }

    private string? BuildDataSourceHint()
    {
        try
        {
            var sources = _configDb.Queryable<ReportDataSource>()
                .Where(x => x.Enabled)
                .OrderBy(x => x.DataSourceKey)
                .ToList();

            if (sources.Count == 0)
            {
                return null;
            }

            var labels = sources
                .Select(source =>
                {
                    var display = string.IsNullOrWhiteSpace(source.DisplayName)
                        ? source.ProviderType
                        : source.DisplayName;
                    return $"{source.DataSourceKey} ({display})";
                })
                .Take(10)
                .ToList();

            return "可用的 dataSourceKey 值: " + string.Join(", ", labels) + "。";
        }
        catch
        {
            return null;
        }
    }

    private void UpsertReportDefinition(string reportKey, string? title, string dslJson, int? version)
    {
        var existing = _configDb.Queryable<ReportDefinition>()
            .First(x => x.ReportKey == reportKey);

        if (existing is null)
        {
            var entity = new ReportDefinition
            {
                Id = Guid.NewGuid(),
                ReportKey = reportKey,
                Title = title,
                DslJson = dslJson,
                Version = version is > 0 ? version.Value : 1,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _configDb.Insertable(entity).ExecuteCommand();
            return;
        }

        existing.Title = string.IsNullOrWhiteSpace(title) ? existing.Title : title;
        existing.DslJson = dslJson;
        if (version is > 0)
        {
            existing.Version = version.Value;
        }

        existing.UpdatedAt = DateTime.UtcNow;
        _configDb.Updateable(existing).ExecuteCommand();
    }

    private static Dictionary<string, object?> MergeParameters(ReportDsl report, Dictionary<string, object?> overrides)
    {
        var parameters = new Dictionary<string, object?>(StringComparer.OrdinalIgnoreCase);
        foreach (var param in report.GlobalParams)
        {
            if (!string.IsNullOrWhiteSpace(param.Key))
            {
                parameters[param.Key] = param.DefaultValue;
            }
        }

        foreach (var pair in overrides)
        {
            parameters[pair.Key] = pair.Value;
        }

        return parameters;
    }

    private static bool TryDeserializeDsl(string json, out ReportDsl report, out string? error)
    {
        try
        {
            report = JsonSerializer.Deserialize<ReportDsl>(json, new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            }) ?? new ReportDsl();
            error = null;
            return true;
        }
        catch (Exception ex)
        {
            report = new ReportDsl();
            error = ex.Message;
            return false;
        }
    }

    private static ReportExecutionResponse ToExecutionResponse(DataTable table)
    {
        var response = new ReportExecutionResponse
        {
            RowCount = table.Rows.Count
        };

        foreach (DataColumn column in table.Columns)
        {
            response.Columns.Add(new ReportColumnMeta
            {
                Name = column.ColumnName,
                DataType = column.DataType.Name
            });
        }

        foreach (DataRow row in table.Rows)
        {
            var item = new Dictionary<string, object?>(StringComparer.OrdinalIgnoreCase);
            foreach (DataColumn column in table.Columns)
            {
                var value = row[column];
                item[column.ColumnName] = value == DBNull.Value ? null : value;
            }

            response.Rows.Add(item);
        }

        return response;
    }

    private static string ExtractJsonPayload(string content)
    {
        var trimmed = content.Trim();
        if (trimmed.StartsWith("```", StringComparison.Ordinal))
        {
            var firstFenceEnd = trimmed.IndexOf('\n');
            var lastFence = trimmed.LastIndexOf("```", StringComparison.Ordinal);
            if (firstFenceEnd >= 0 && lastFence > firstFenceEnd)
            {
                return trimmed.Substring(firstFenceEnd + 1, lastFence - firstFenceEnd - 1).Trim();
            }
        }

        // Strip leading/trailing text so the payload is pure JSON.
        var start = trimmed.IndexOf('{');
        var end = trimmed.LastIndexOf('}');
        if (start >= 0 && end > start)
        {
            return trimmed.Substring(start, end - start + 1);
        }

        return trimmed;
    }

    private static bool TryParseJson(string json, out string? error)
    {
        try
        {
            using var _ = JsonDocument.Parse(json);
            error = null;
            return true;
        }
        catch (Exception ex)
        {
            error = ex.Message;
            return false;
        }
    }

    private sealed class OpenAiChatCompletionRequest
    {
        [JsonPropertyName("model")]
        public string Model { get; set; } = string.Empty;

        [JsonPropertyName("messages")]
        public List<OpenAiChatMessage> Messages { get; set; } = new();

        [JsonPropertyName("max_tokens")]
        public int MaxTokens { get; set; }

        [JsonPropertyName("temperature")]
        public double Temperature { get; set; }
    }

    private sealed class OpenAiChatMessage
    {
        [JsonPropertyName("role")]
        public string Role { get; set; } = string.Empty;

        [JsonPropertyName("content")]
        public string Content { get; set; } = string.Empty;
    }

    private sealed class OpenAiChatCompletionResponse
    {
        [JsonPropertyName("choices")]
        public List<OpenAiChatChoice> Choices { get; set; } = new();
    }

    private sealed class OpenAiChatChoice
    {
        [JsonPropertyName("message")]
        public OpenAiChatMessage? Message { get; set; }
    }
}

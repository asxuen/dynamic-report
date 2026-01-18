using System.Data;
using System.Text.Json;
using DynamicReport.Application.Query;
using DynamicReport.Application.Validation;
using DynamicReport.Contracts;
using DynamicReport.Domain.Dsl;
using DynamicReport.Infrastructure.Database.Entities;
using Microsoft.AspNetCore.Mvc;
using SqlSugar;

namespace DynamicReport.Controllers;

[ApiController]
[Route("api/report")]
public sealed class ReportController : ControllerBase
{
    private readonly ISqlSugarClient _configDb;
    private readonly IQueryExecutor _executor;

    public ReportController(ISqlSugarClient configDb, IQueryExecutor executor)
    {
        _configDb = configDb;
        _executor = executor;
    }

    [HttpPost("execute")]
    public IActionResult Execute([FromBody] ReportExecutionRequest request)
    {
        var report = ResolveReport(request, _configDb);
        if (report is null)
        {
            return BadRequest(new { message = "ReportKey or Report is required." });
        }

        var datasetId = string.IsNullOrWhiteSpace(request.DatasetId)
            ? report.Datasets.FirstOrDefault()?.Id
            : request.DatasetId;

        if (string.IsNullOrWhiteSpace(datasetId))
        {
            return BadRequest(new { message = "DatasetId is required when report has no datasets." });
        }

        var parameters = MergeParameters(report, request.Parameters ?? new Dictionary<string, object?>());
        var context = new QueryContext
        {
            Report = report,
            DatasetId = datasetId,
            Parameters = parameters,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize
        };

        var validationErrors = ReportDslValidator.Validate(report, datasetId, parameters);
        if (validationErrors.Count > 0)
        {
            return BadRequest(new { message = "Report validation failed.", errors = validationErrors });
        }

        var table = _executor.Execute(context);
        var response = ToResponse(table);
        return Ok(response);
    }

    private static ReportDsl? ResolveReport(ReportExecutionRequest request, ISqlSugarClient configDb)
    {
        if (request.Report is not null)
        {
            return request.Report;
        }

        if (string.IsNullOrWhiteSpace(request.ReportKey))
        {
            return null;
        }

        var definition = configDb.Queryable<ReportDefinition>()
            .Where(x => x.ReportKey == request.ReportKey)
            .First();

        if (definition is null)
        {
            return null;
        }

        return JsonSerializer.Deserialize<ReportDsl>(definition.DslJson, new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        });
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

    private static ReportExecutionResponse ToResponse(DataTable table)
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
}

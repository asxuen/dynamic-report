using System.Text.RegularExpressions;
using DynamicReport.Domain.Dsl;

namespace DynamicReport.Application.Validation;

public static class ReportDslValidator
{
    private static readonly Regex IdentifierRegex = new(@"^[A-Za-z_][A-Za-z0-9_]*$", RegexOptions.Compiled);
    private static readonly Regex KeyRegex = new(@"^[A-Za-z0-9_\-]+$", RegexOptions.Compiled);
    private static readonly HashSet<string> AllowedJoinTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "left", "inner", "right", "full", "leftjoin", "innerjoin", "rightjoin", "fulljoin", "fullouter"
    };
    private static readonly HashSet<string> AllowedOperators = new(StringComparer.OrdinalIgnoreCase)
    {
        "=", "==", "!=", "<>", ">", ">=", "<", "<=", "like", "in", "between"
    };
    private static readonly HashSet<string> AllowedAggregateFunctions = new(StringComparer.OrdinalIgnoreCase)
    {
        "sum", "count", "avg", "min", "max"
    };
    private static readonly HashSet<string> AllowedProviderTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "postgres", "pgsql", "postgresql", "mysql", "sqlserver", "mssql"
    };

    public static List<string> Validate(ReportDsl report, string? datasetId, Dictionary<string, object?> parameters)
    {
        var errors = new List<string>();
        if (report is null)
        {
            errors.Add("Report is required.");
            return errors;
        }

        if (string.IsNullOrWhiteSpace(report.ReportId))
        {
            errors.Add("ReportId is required.");
        }

        if (report.Datasets.Count == 0)
        {
            errors.Add("At least one dataset is required.");
            return errors;
        }

        var targetId = string.IsNullOrWhiteSpace(datasetId)
            ? report.Datasets.First().Id
            : datasetId;

        var dataset = report.Datasets.FirstOrDefault(d => d.Id == targetId);
        if (dataset is null)
        {
            errors.Add($"Dataset '{targetId}' not found.");
            return errors;
        }

        ValidateDataset(dataset, errors);
        ValidateFilters(dataset.QueryLogic, report, parameters, errors);

        return errors;
    }

    public static bool IsKey(string key) => KeyRegex.IsMatch(key);
    public static bool IsProviderType(string providerType) => AllowedProviderTypes.Contains(providerType);

    private static void ValidateDataset(DatasetDsl dataset, List<string> errors)
    {
        if (string.IsNullOrWhiteSpace(dataset.Id))
        {
            errors.Add("Dataset Id is required.");
        }

        if (string.IsNullOrWhiteSpace(dataset.DataSourceKey))
        {
            errors.Add("Dataset DataSourceKey is required.");
        }
        else if (!IsKey(dataset.DataSourceKey))
        {
            errors.Add($"Dataset DataSourceKey '{dataset.DataSourceKey}' is invalid.");
        }

        if (!IsQualifiedName(dataset.MainTable.Name))
        {
            errors.Add("MainTable name is invalid.");
        }

        if (!string.IsNullOrWhiteSpace(dataset.MainTable.Alias) && !IsIdentifier(dataset.MainTable.Alias))
        {
            errors.Add("MainTable alias is invalid.");
        }

        foreach (var join in dataset.Joins)
        {
            if (!IsQualifiedName(join.TableName))
            {
                errors.Add("Join table name is invalid.");
            }

            if (!string.IsNullOrWhiteSpace(join.Alias) && !IsIdentifier(join.Alias))
            {
                errors.Add("Join alias is invalid.");
            }

            if (!string.IsNullOrWhiteSpace(join.JoinType) && !AllowedJoinTypes.Contains(join.JoinType))
            {
                errors.Add($"Join type '{join.JoinType}' is not allowed.");
            }

            foreach (var condition in join.On)
            {
                if (!IsQualifiedName(condition.Left))
                {
                    errors.Add("Join condition left field is invalid.");
                }

                if (!IsQualifiedName(condition.Right))
                {
                    errors.Add("Join condition right field is invalid.");
                }

                if (!AllowedOperators.Contains(condition.Operator ?? string.Empty))
                {
                    errors.Add($"Join operator '{condition.Operator}' is not allowed.");
                }
            }
        }

        foreach (var field in dataset.Fields)
        {
            if (string.IsNullOrWhiteSpace(field.Source))
            {
                errors.Add("Field source is required.");
                continue;
            }

            if (!IsFieldExpression(field.Source))
            {
                errors.Add($"Field source '{field.Source}' is invalid.");
            }
        }

        if (dataset.QueryLogic is null)
        {
            return;
        }

        foreach (var group in dataset.QueryLogic.GroupBy)
        {
            if (!IsFieldExpression(group))
            {
                errors.Add($"GroupBy field '{group}' is invalid.");
            }
        }

        foreach (var order in dataset.QueryLogic.OrderBy)
        {
            if (!IsFieldExpression(order.Field))
            {
                errors.Add($"OrderBy field '{order.Field}' is invalid.");
            }

            if (!string.IsNullOrWhiteSpace(order.Type) &&
                !order.Type.Equals("asc", StringComparison.OrdinalIgnoreCase) &&
                !order.Type.Equals("desc", StringComparison.OrdinalIgnoreCase))
            {
                errors.Add($"OrderBy direction '{order.Type}' is invalid.");
            }
        }
    }

    private static void ValidateFilters(QueryLogicDef? logic, ReportDsl report, Dictionary<string, object?> parameters, List<string> errors)
    {
        if (logic is null)
        {
            return;
        }

        foreach (var filter in logic.Filters)
        {
            if (!IsFieldExpression(filter.Field))
            {
                errors.Add($"Filter field '{filter.Field}' is invalid.");
            }

            if (!AllowedOperators.Contains(filter.Operator ?? string.Empty))
            {
                errors.Add($"Filter operator '{filter.Operator}' is not allowed.");
            }

            if (filter.Value is string text && text.StartsWith("$global_param.", StringComparison.OrdinalIgnoreCase))
            {
                var key = text.Substring("$global_param.".Length);
                var hasParam = parameters.ContainsKey(key)
                               || report.GlobalParams.Any(p => p.Key.Equals(key, StringComparison.OrdinalIgnoreCase));
                if (!hasParam)
                {
                    errors.Add($"Global parameter '{key}' is not defined.");
                }
            }
        }
    }

    private static bool IsIdentifier(string input)
    {
        return !string.IsNullOrWhiteSpace(input) && IdentifierRegex.IsMatch(input);
    }

    private static bool IsQualifiedName(string input)
    {
        if (string.IsNullOrWhiteSpace(input))
        {
            return false;
        }

        var parts = input.Split('.', StringSplitOptions.RemoveEmptyEntries);
        return parts.Length > 0 && parts.All(IsIdentifier);
    }

    private static bool IsFieldExpression(string input)
    {
        if (string.IsNullOrWhiteSpace(input))
        {
            return false;
        }

        if (input == "*")
        {
            return true;
        }

        if (IsQualifiedName(input))
        {
            return true;
        }

        var trimmed = input.Trim();
        var openParen = trimmed.IndexOf('(');
        var closeParen = trimmed.LastIndexOf(')');
        if (openParen <= 0 || closeParen != trimmed.Length - 1)
        {
            return false;
        }

        var funcName = trimmed[..openParen];
        if (!AllowedAggregateFunctions.Contains(funcName))
        {
            return false;
        }

        var arg = trimmed[(openParen + 1)..closeParen].Trim();
        return arg == "*" || IsQualifiedName(arg);
    }
}

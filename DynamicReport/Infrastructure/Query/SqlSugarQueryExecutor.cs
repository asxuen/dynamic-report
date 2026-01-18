using System.Data;
using System.Text;
using System.Text.Json;
using DynamicReport.Application.Query;
using DynamicReport.Domain.Dsl;
using DynamicReport.Infrastructure.Database.Entities;
using SqlSugar;
using DbType = SqlSugar.DbType;

namespace DynamicReport.Infrastructure.Query;

public sealed class SqlSugarQueryExecutor : IQueryExecutor
{
    private readonly ISqlSugarClient _configDb;

    public SqlSugarQueryExecutor(ISqlSugarClient configDb)
    {
        _configDb = configDb;
    }

    public string ProviderType => "SqlSugar";

    public DataTable Execute(QueryContext context)
    {
        var dataset = context.Report.Datasets.FirstOrDefault(d => d.Id == context.DatasetId);
        if (dataset is null)
        {
            throw new InvalidOperationException($"Dataset '{context.DatasetId}' not found.");
        }

        var dataSource = _configDb.Queryable<ReportDataSource>()
            .Where(x => x.DataSourceKey == dataset.DataSourceKey && x.Enabled)
            .First();

        if (dataSource is null)
        {
            throw new InvalidOperationException($"Data source '{dataset.DataSourceKey}' not found or disabled.");
        }

        var dbType = ResolveDbType(dataSource.ProviderType);
        using var dataDb = new SqlSugarClient(new ConnectionConfig
        {
            ConnectionString = dataSource.ConnectionString,
            DbType = dbType,
            IsAutoCloseConnection = true
        });

        var parameters = new List<SugarParameter>();
        var sql = BuildSql(dataset, context, parameters);
        return dataDb.Ado.GetDataTable(sql, parameters);
    }

    private static DbType ResolveDbType(string providerType)
    {
        if (string.IsNullOrWhiteSpace(providerType))
        {
            return DbType.PostgreSQL;
        }

        return providerType.Trim().ToLowerInvariant() switch
        {
            "postgres" or "pgsql" or "postgresql" => DbType.PostgreSQL,
            "mysql" => DbType.MySql,
            "sqlserver" or "mssql" => DbType.SqlServer,
            _ => throw new InvalidOperationException($"Unsupported provider type '{providerType}'.")
        };
    }

    private static string BuildSql(DatasetDsl dataset, QueryContext context, List<SugarParameter> parameters)
    {
        var sql = new StringBuilder();

        sql.Append("SELECT ");
        if (dataset.Fields.Count == 0)
        {
            sql.Append('*');
        }
        else
        {
            var selectParts = dataset.Fields.Select(field =>
            {
                var alias = string.IsNullOrWhiteSpace(field.Alias) ? null : field.Alias;
                return alias is null
                    ? field.Source
                    : $"{field.Source} AS {QuoteIdentifier(alias)}";
            });
            sql.Append(string.Join(", ", selectParts));
        }

        sql.Append(" FROM ");
        sql.Append(QuoteQualifiedName(dataset.MainTable.Name));
        if (!string.IsNullOrWhiteSpace(dataset.MainTable.Alias))
        {
            sql.Append(' ');
            sql.Append(QuoteIdentifier(dataset.MainTable.Alias));
        }

        foreach (var join in dataset.Joins)
        {
            sql.Append(' ');
            sql.Append(ResolveJoinType(join.JoinType));
            sql.Append(" JOIN ");
            sql.Append(QuoteQualifiedName(join.TableName));
            if (!string.IsNullOrWhiteSpace(join.Alias))
            {
                sql.Append(' ');
                sql.Append(QuoteIdentifier(join.Alias));
            }

            if (join.On.Count > 0)
            {
                sql.Append(" ON ");
                var conditions = join.On.Select(condition =>
                    $"{condition.Left} {ResolveComparisonOperator(condition.Operator)} {condition.Right}");
                sql.Append(string.Join(" AND ", conditions));
            }
        }

        var queryLogic = dataset.QueryLogic;
        if (queryLogic is not null && queryLogic.Filters.Count > 0)
        {
            var whereClauses = new List<string>();
            foreach (var filter in queryLogic.Filters)
            {
                var clause = BuildFilterClause(filter, context, parameters);
                if (!string.IsNullOrWhiteSpace(clause))
                {
                    whereClauses.Add(clause);
                }
            }

            if (whereClauses.Count > 0)
            {
                sql.Append(" WHERE ");
                sql.Append(string.Join(" AND ", whereClauses));
            }
        }

        if (queryLogic is not null && queryLogic.GroupBy.Count > 0)
        {
            sql.Append(" GROUP BY ");
            sql.Append(string.Join(", ", queryLogic.GroupBy));
        }

        if (queryLogic is not null && queryLogic.OrderBy.Count > 0)
        {
            sql.Append(" ORDER BY ");
            var orderParts = queryLogic.OrderBy.Select(order =>
                $"{order.Field} {ResolveOrderDirection(order.Type)}");
            sql.Append(string.Join(", ", orderParts));
        }

        var isAggregate = queryLogic is not null && queryLogic.GroupBy.Count > 0;
        if (!isAggregate && context.PageNumber.HasValue && context.PageSize.HasValue)
        {
            var pageNumber = Math.Max(1, context.PageNumber.Value);
            var pageSize = Math.Max(1, context.PageSize.Value);
            var offset = (pageNumber - 1) * pageSize;
            var limitParam = NextParam(parameters, pageSize);
            var offsetParam = NextParam(parameters, offset);
            sql.Append($" LIMIT {limitParam} OFFSET {offsetParam}");
        }

        return sql.ToString();
    }

    private static string BuildFilterClause(FilterDef filter, QueryContext context, List<SugarParameter> parameters)
    {
        var op = (filter.Operator ?? "=").Trim().ToLowerInvariant();
        var field = filter.Field;

        if (string.IsNullOrWhiteSpace(field))
        {
            return string.Empty;
        }

        if (op is "in")
        {
            var values = ResolveValueList(filter.Value, context);
            if (values.Count == 0)
            {
                return "1 = 0";
            }

            var placeholders = values.Select(value => NextParam(parameters, value)).ToList();
            return $"{field} IN ({string.Join(", ", placeholders)})";
        }

        if (op is "between")
        {
            var values = ResolveValueList(filter.Value, context);
            if (values.Count < 2)
            {
                return string.Empty;
            }

            var start = NextParam(parameters, values[0]);
            var end = NextParam(parameters, values[1]);
            return $"{field} BETWEEN {start} AND {end}";
        }

        var value = ResolveValue(filter.Value, context);
        var param = NextParam(parameters, value);
        return $"{field} {ResolveComparisonOperator(op)} {param}";
    }

    private static string ResolveJoinType(string joinType)
    {
        return joinType.Trim().ToLowerInvariant() switch
        {
            "inner" or "innerjoin" => "INNER",
            "right" or "rightjoin" => "RIGHT",
            "full" or "fulljoin" or "fullouter" => "FULL",
            _ => "LEFT"
        };
    }

    private static string ResolveComparisonOperator(string op)
    {
        return op.Trim().ToLowerInvariant() switch
        {
            "=" or "==" => "=",
            "!=" or "<>" => "<>",
            ">" => ">",
            ">=" => ">=",
            "<" => "<",
            "<=" => "<=",
            "like" => "LIKE",
            _ => "="
        };
    }

    private static string ResolveOrderDirection(string direction)
    {
        return direction.Trim().ToLowerInvariant() == "desc" ? "DESC" : "ASC";
    }

    private static string QuoteIdentifier(string identifier)
    {
        return $"\"{identifier.Replace("\"", "\"\"")}\"";
    }

    private static string QuoteQualifiedName(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
        {
            return name;
        }

        var parts = name.Split('.', StringSplitOptions.RemoveEmptyEntries);
        return string.Join(".", parts.Select(QuoteIdentifier));
    }

    private static string NextParam(List<SugarParameter> parameters, object? value)
    {
        var name = $"@p{parameters.Count}";
        parameters.Add(new SugarParameter(name, value ?? DBNull.Value));
        return name;
    }

    private static object? ResolveValue(object? value, QueryContext context)
    {
        if (value is null)
        {
            return null;
        }

        if (value is string text && text.StartsWith("$global_param.", StringComparison.OrdinalIgnoreCase))
        {
            var key = text.Substring("$global_param.".Length);
            if (!context.Parameters.TryGetValue(key, out var resolved))
            {
                return null;
            }

            return resolved is JsonElement resolvedElement ? ConvertJsonElement(resolvedElement) : resolved;
        }

        if (value is JsonElement element)
        {
            return ConvertJsonElement(element);
        }

        return value;
    }

    private static List<object?> ResolveValueList(object? value, QueryContext context)
    {
        if (value is string text && text.StartsWith("$global_param.", StringComparison.OrdinalIgnoreCase))
        {
            var key = text.Substring("$global_param.".Length);
            if (!context.Parameters.TryGetValue(key, out var resolved) || resolved is null)
            {
                return new List<object?>();
            }

            if (resolved is JsonElement resolvedElement && resolvedElement.ValueKind == JsonValueKind.Array)
            {
                return resolvedElement.EnumerateArray().Select(ConvertJsonElement).ToList();
            }

            if (resolved is IEnumerable<object?> list && resolved is not string)
            {
                return list.ToList();
            }

            if (resolved is JsonElement resolvedItemElement)
            {
                return new List<object?> { ConvertJsonElement(resolvedItemElement) };
            }

            return new List<object?> { resolved };
        }

        if (value is JsonElement element && element.ValueKind == JsonValueKind.Array)
        {
            return element.EnumerateArray().Select(item => ConvertJsonElement(item)).ToList();
        }

        var single = ResolveValue(value, context);
        return single is null ? new List<object?>() : new List<object?> { single };
    }

    private static object? ConvertJsonElement(JsonElement element)
    {
        return element.ValueKind switch
        {
            JsonValueKind.String => element.GetString(),
            JsonValueKind.Number => element.TryGetInt64(out var intValue)
                ? intValue
                : element.TryGetDecimal(out var decimalValue)
                    ? decimalValue
                    : element.GetDouble(),
            JsonValueKind.True => true,
            JsonValueKind.False => false,
            JsonValueKind.Null => null,
            _ => element.GetRawText()
        };
    }
}

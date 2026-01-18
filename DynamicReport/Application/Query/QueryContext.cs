using DynamicReport.Domain.Dsl;

namespace DynamicReport.Application.Query;

public sealed class QueryContext
{
    public ReportDsl Report { get; init; } = new();
    public string DatasetId { get; init; } = string.Empty;
    public Dictionary<string, object?> Parameters { get; init; } = new();
    public int? PageNumber { get; init; }
    public int? PageSize { get; init; }
}

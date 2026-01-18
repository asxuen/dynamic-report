using DynamicReport.Domain.Dsl;

namespace DynamicReport.Contracts;

public sealed class ReportExecutionRequest
{
    public string? ReportKey { get; set; }
    public ReportDsl? Report { get; set; }
    public string? DatasetId { get; set; }
    public Dictionary<string, object?> Parameters { get; set; } = new();
    public int? PageNumber { get; set; }
    public int? PageSize { get; set; }
}

namespace DynamicReport.Contracts;

public sealed class ReportDefinitionUpsertRequest
{
    public string ReportKey { get; set; } = string.Empty;
    public string? Title { get; set; }
    public string DslJson { get; set; } = "{}";
    public int Version { get; set; } = 1;
}

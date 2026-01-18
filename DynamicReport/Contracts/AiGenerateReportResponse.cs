namespace DynamicReport.Contracts;

public sealed class AiGenerateReportResponse
{
    public string Model { get; set; } = string.Empty;
    public string DslJson { get; set; } = string.Empty;
    public string? ReportKey { get; set; }
    public ReportExecutionResponse? Preview { get; set; }
}

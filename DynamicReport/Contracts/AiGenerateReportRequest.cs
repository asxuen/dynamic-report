namespace DynamicReport.Contracts;

public sealed class AiGenerateReportRequest
{
    public string? Context { get; set; }
    public string? ReportKey { get; set; }
    public string? Title { get; set; }
    public int? Version { get; set; }
    public bool Save { get; set; } = true;
    public bool Preview { get; set; }
    public string? DatasetId { get; set; }
    public Dictionary<string, object?> Parameters { get; set; } = new();
    public int? PageNumber { get; set; }
    public int? PageSize { get; set; }
    public string? Model { get; set; }
    public int? MaxTokens { get; set; }
    public double? Temperature { get; set; }
}

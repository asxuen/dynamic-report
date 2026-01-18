namespace DynamicReport.Contracts;

public sealed class AiGenerateDslResponse
{
    public string Model { get; set; } = string.Empty;
    public string DslJson { get; set; } = string.Empty;
}

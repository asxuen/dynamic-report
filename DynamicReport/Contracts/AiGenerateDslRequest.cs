namespace DynamicReport.Contracts;

public sealed class AiGenerateDslRequest
{
    public string? Context { get; set; }
    public string? Model { get; set; }
    public int? MaxTokens { get; set; }
    public double? Temperature { get; set; }
}

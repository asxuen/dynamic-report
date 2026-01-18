namespace DynamicReport.Application.Ai;

public sealed class AiProxyOptions
{
    public const string SectionName = "AiProxy";

    public string ChatCompletionsUrl { get; set; } = string.Empty;
    public string ApiKey { get; set; } = string.Empty;
    public string DefaultModel { get; set; } = string.Empty;
    public int MaxTokens { get; set; } = 2048;
    public double Temperature { get; set; } = 0.7;
    public string? SystemPrompt { get; set; }
}

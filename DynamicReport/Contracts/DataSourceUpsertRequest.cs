namespace DynamicReport.Contracts;

public sealed class DataSourceUpsertRequest
{
    public string DataSourceKey { get; set; } = string.Empty;
    public string ProviderType { get; set; } = "postgres";
    public string ConnectionString { get; set; } = string.Empty;
    public string? DisplayName { get; set; }
    public bool Enabled { get; set; } = true;
}

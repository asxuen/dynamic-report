using SqlSugar;

namespace DynamicReport.Infrastructure.Database.Entities;

[SugarTable("report_data_source")]
public sealed class ReportDataSource
{
    [SugarColumn(ColumnName = "id", IsPrimaryKey = true, ColumnDataType = "uuid")]
    public Guid Id { get; set; }

    [SugarColumn(ColumnName = "data_source_key", Length = 200, IsNullable = false)]
    public string DataSourceKey { get; set; } = string.Empty;

    [SugarColumn(ColumnName = "provider_type", Length = 100, IsNullable = false)]
    public string ProviderType { get; set; } = string.Empty;

    [SugarColumn(ColumnName = "connection_string", ColumnDataType = "text", IsNullable = false)]
    public string ConnectionString { get; set; } = string.Empty;

    [SugarColumn(ColumnName = "display_name", Length = 200, IsNullable = true)]
    public string? DisplayName { get; set; }

    [SugarColumn(ColumnName = "enabled", IsNullable = false)]
    public bool Enabled { get; set; } = true;

    [SugarColumn(ColumnName = "created_at", ColumnDataType = "timestamptz", IsNullable = false)]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [SugarColumn(ColumnName = "updated_at", ColumnDataType = "timestamptz", IsNullable = false)]
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

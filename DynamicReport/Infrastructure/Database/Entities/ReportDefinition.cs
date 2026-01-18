using SqlSugar;

namespace DynamicReport.Infrastructure.Database.Entities;

[SugarTable("report_definition")]
public sealed class ReportDefinition
{
    [SugarColumn(ColumnName = "id", IsPrimaryKey = true, ColumnDataType = "uuid")]
    public Guid Id { get; set; }

    [SugarColumn(ColumnName = "report_key", Length = 200, IsNullable = false)]
    public string ReportKey { get; set; } = string.Empty;

    [SugarColumn(ColumnName = "title", Length = 200, IsNullable = true)]
    public string? Title { get; set; }

    [SugarColumn(ColumnName = "dsl_json", ColumnDataType = "jsonb", IsNullable = false)]
    public string DslJson { get; set; } = "{}";

    [SugarColumn(ColumnName = "version", IsNullable = false)]
    public int Version { get; set; } = 1;

    [SugarColumn(ColumnName = "created_at", ColumnDataType = "timestamptz", IsNullable = false)]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    [SugarColumn(ColumnName = "updated_at", ColumnDataType = "timestamptz", IsNullable = false)]
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

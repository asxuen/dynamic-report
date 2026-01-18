using SqlSugar;

namespace DynamicReport.Infrastructure.Database.Entities;

[SugarTable("report_param_template")]
public sealed class ReportParamTemplate
{
    [SugarColumn(ColumnName = "id", IsPrimaryKey = true, ColumnDataType = "uuid")]
    public Guid Id { get; set; }

    [SugarColumn(ColumnName = "report_key", Length = 200, IsNullable = false)]
    public string ReportKey { get; set; } = string.Empty;

    [SugarColumn(ColumnName = "params_json", ColumnDataType = "jsonb", IsNullable = false)]
    public string ParamsJson { get; set; } = "{}";

    [SugarColumn(ColumnName = "created_at", ColumnDataType = "timestamptz", IsNullable = false)]
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

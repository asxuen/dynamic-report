namespace DynamicReport.Contracts;

public sealed class ReportExecutionResponse
{
    public List<ReportColumnMeta> Columns { get; set; } = new();
    public List<Dictionary<string, object?>> Rows { get; set; } = new();
    public int RowCount { get; set; }
}

public sealed class ReportColumnMeta
{
    public string Name { get; set; } = string.Empty;
    public string DataType { get; set; } = string.Empty;
}

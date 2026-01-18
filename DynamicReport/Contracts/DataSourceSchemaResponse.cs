namespace DynamicReport.Contracts;

public sealed class DataSourceSchemaResponse
{
    public string DataSourceKey { get; set; } = string.Empty;
    public List<TableSchema> Tables { get; set; } = new();
}

public sealed class TableSchema
{
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public List<ColumnSchema> Columns { get; set; } = new();
}

public sealed class ColumnSchema
{
    public string Name { get; set; } = string.Empty;
    public string DataType { get; set; } = string.Empty;
    public bool IsNullable { get; set; }
    public bool IsPrimaryKey { get; set; }
}

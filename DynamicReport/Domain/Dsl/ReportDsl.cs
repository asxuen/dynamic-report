namespace DynamicReport.Domain.Dsl;

public sealed class ReportDsl
{
    public string ReportId { get; set; } = string.Empty;
    public string? Title { get; set; }
    public List<GlobalParamDef> GlobalParams { get; set; } = new();
    public List<DatasetDsl> Datasets { get; set; } = new();
    public List<ComponentDef> Components { get; set; } = new();
}

public sealed class GlobalParamDef
{
    public string Key { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public object? DefaultValue { get; set; }
}

public sealed class DatasetDsl
{
    public string Id { get; set; } = string.Empty;
    public string DataSourceKey { get; set; } = string.Empty;
    public TableDef MainTable { get; set; } = new();
    public List<JoinDef> Joins { get; set; } = new();
    public QueryLogicDef? QueryLogic { get; set; }
    public List<FieldDef> Fields { get; set; } = new();
}

public sealed class TableDef
{
    public string Name { get; set; } = string.Empty;
    public string Alias { get; set; } = string.Empty;
}

public sealed class JoinDef
{
    public string TableName { get; set; } = string.Empty;
    public string Alias { get; set; } = string.Empty;
    public string JoinType { get; set; } = "Left";
    public List<JoinOnDef> On { get; set; } = new();
}

public sealed class JoinOnDef
{
    public string Left { get; set; } = string.Empty;
    public string Operator { get; set; } = "=";
    public string Right { get; set; } = string.Empty;
}

public sealed class QueryLogicDef
{
    public List<FilterDef> Filters { get; set; } = new();
    public List<string> GroupBy { get; set; } = new();
    public List<OrderByDef> OrderBy { get; set; } = new();
}

public sealed class FilterDef
{
    public string Field { get; set; } = string.Empty;
    public string Operator { get; set; } = "=";
    public object? Value { get; set; }
}

public sealed class OrderByDef
{
    public string Field { get; set; } = string.Empty;
    public string Type { get; set; } = "asc";
}

public sealed class FieldDef
{
    public string Source { get; set; } = string.Empty;
    public string Alias { get; set; } = string.Empty;
    public string DataType { get; set; } = string.Empty;
}

public sealed class ComponentDef
{
    public string Id { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string? Title { get; set; }
    public LayoutDef? Layout { get; set; }
    public DataBindingDef? DataBinding { get; set; }
}

public sealed class LayoutDef
{
    public int X { get; set; }
    public int Y { get; set; }
    public int W { get; set; }
    public int H { get; set; }
}

public sealed class DataBindingDef
{
    public string DatasetId { get; set; } = string.Empty;
    public Dictionary<string, string> Mappings { get; set; } = new();
}

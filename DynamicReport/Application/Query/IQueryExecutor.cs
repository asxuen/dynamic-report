using System.Data;

namespace DynamicReport.Application.Query;

public interface IQueryExecutor
{
    string ProviderType { get; }
    DataTable Execute(QueryContext context);
}

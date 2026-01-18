using DynamicReport.Contracts;
using DynamicReport.Application.Validation;
using DynamicReport.Infrastructure.Database.Entities;
using Microsoft.AspNetCore.Mvc;
using SqlSugar;
using DbType = SqlSugar.DbType;

namespace DynamicReport.Controllers;

[ApiController]
[Route("api/config/data-sources")]
public sealed class DataSourcesController : ControllerBase
{
    private readonly ISqlSugarClient _db;

    public DataSourcesController(ISqlSugarClient db)
    {
        _db = db;
    }

    [HttpGet]
    public ActionResult<List<ReportDataSource>> GetAll()
    {
        var items = _db.Queryable<ReportDataSource>().OrderBy(x => x.DataSourceKey).ToList();
        return Ok(items);
    }

    [HttpGet("{key}")]
    public ActionResult<ReportDataSource> GetByKey(string key)
    {
        if (!ReportDslValidator.IsKey(key))
        {
            return BadRequest(new { message = "DataSourceKey format is invalid." });
        }

        var item = _db.Queryable<ReportDataSource>().First(x => x.DataSourceKey == key);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public ActionResult<ReportDataSource> Create([FromBody] DataSourceUpsertRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.DataSourceKey))
        {
            return BadRequest(new { message = "DataSourceKey is required." });
        }

        var key = request.DataSourceKey.Trim();
        if (!ReportDslValidator.IsKey(key))
        {
            return BadRequest(new { message = "DataSourceKey format is invalid." });
        }

        if (string.IsNullOrWhiteSpace(request.ConnectionString))
        {
            return BadRequest(new { message = "ConnectionString is required." });
        }

        if (!string.IsNullOrWhiteSpace(request.ProviderType) && !ReportDslValidator.IsProviderType(request.ProviderType))
        {
            return BadRequest(new { message = "ProviderType is not supported." });
        }

        var exists = _db.Queryable<ReportDataSource>().Any(x => x.DataSourceKey == key);
        if (exists)
        {
            return Conflict(new { message = "DataSourceKey already exists." });
        }

        var entity = new ReportDataSource
        {
            Id = Guid.NewGuid(),
            DataSourceKey = key,
            ProviderType = string.IsNullOrWhiteSpace(request.ProviderType) ? "postgres" : request.ProviderType.Trim(),
            ConnectionString = request.ConnectionString,
            DisplayName = request.DisplayName,
            Enabled = request.Enabled,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _db.Insertable(entity).ExecuteCommand();
        return Created($"/api/config/data-sources/{entity.DataSourceKey}", entity);
    }

    [HttpPut("{key}")]
    public ActionResult<ReportDataSource> Update(string key, [FromBody] DataSourceUpsertRequest request)
    {
        if (!ReportDslValidator.IsKey(key))
        {
            return BadRequest(new { message = "DataSourceKey format is invalid." });
        }

        if (!string.IsNullOrWhiteSpace(request.ProviderType) && !ReportDslValidator.IsProviderType(request.ProviderType))
        {
            return BadRequest(new { message = "ProviderType is not supported." });
        }

        var item = _db.Queryable<ReportDataSource>().First(x => x.DataSourceKey == key);
        if (item is null)
        {
            return NotFound();
        }

        item.ProviderType = string.IsNullOrWhiteSpace(request.ProviderType) ? item.ProviderType : request.ProviderType.Trim();
        item.ConnectionString = string.IsNullOrWhiteSpace(request.ConnectionString) ? item.ConnectionString : request.ConnectionString;
        item.DisplayName = request.DisplayName;
        item.Enabled = request.Enabled;
        item.UpdatedAt = DateTime.UtcNow;

        _db.Updateable(item).ExecuteCommand();
        return Ok(item);
    }

    [HttpDelete("{key}")]
    public IActionResult Delete(string key)
    {
        if (!ReportDslValidator.IsKey(key))
        {
            return BadRequest(new { message = "DataSourceKey format is invalid." });
        }

        var count = _db.Deleteable<ReportDataSource>().Where(x => x.DataSourceKey == key).ExecuteCommand();
        return count == 0 ? NotFound() : NoContent();
    }

    [HttpGet("{key}/schema")]
    public ActionResult<DataSourceSchemaResponse> GetSchema(string key)
    {
        if (!ReportDslValidator.IsKey(key))
        {
            return BadRequest(new { message = "DataSourceKey format is invalid." });
        }

        var dataSource = _db.Queryable<ReportDataSource>()
            .Where(x => x.DataSourceKey == key && x.Enabled)
            .First();

        if (dataSource is null)
        {
            return NotFound();
        }

        try
        {
            var dbType = ResolveDbType(dataSource.ProviderType);
            using var dataDb = new SqlSugarClient(new ConnectionConfig
            {
                ConnectionString = dataSource.ConnectionString,
                DbType = dbType,
                IsAutoCloseConnection = true
            });

            var response = new DataSourceSchemaResponse
            {
                DataSourceKey = dataSource.DataSourceKey
            };

            var tables = dataDb.DbMaintenance.GetTableInfoList();
            foreach (var table in tables)
            {
                var tableSchema = new TableSchema
                {
                    Name = table.Name,
                    Description = table.Description
                };

                var columns = dataDb.DbMaintenance.GetColumnInfosByTableName(table.Name, false);
                foreach (var column in columns)
                {
                    tableSchema.Columns.Add(new ColumnSchema
                    {
                        Name = column.DbColumnName,
                        DataType = column.DataType,
                        IsNullable = column.IsNullable,
                        IsPrimaryKey = column.IsPrimarykey
                    });
                }

                response.Tables.Add(tableSchema);
            }

            return Ok(response);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Failed to load schema.", detail = ex.Message });
        }
    }

    private static DbType ResolveDbType(string providerType)
    {
        if (string.IsNullOrWhiteSpace(providerType))
        {
            return DbType.PostgreSQL;
        }

        return providerType.Trim().ToLowerInvariant() switch
        {
            "postgres" or "pgsql" or "postgresql" => DbType.PostgreSQL,
            "mysql" => DbType.MySql,
            "sqlserver" or "mssql" => DbType.SqlServer,
            _ => throw new InvalidOperationException($"Unsupported provider type '{providerType}'.")
        };
    }
}

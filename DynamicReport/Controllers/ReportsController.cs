using System.Text.Json;
using DynamicReport.Contracts;
using DynamicReport.Application.Validation;
using DynamicReport.Infrastructure.Database.Entities;
using Microsoft.AspNetCore.Mvc;
using SqlSugar;

namespace DynamicReport.Controllers;

[ApiController]
[Route("api/reports")]
public sealed class ReportsController : ControllerBase
{
    private readonly ISqlSugarClient _db;

    public ReportsController(ISqlSugarClient db)
    {
        _db = db;
    }

    [HttpGet]
    public ActionResult<List<ReportDefinition>> GetAll()
    {
        var items = _db.Queryable<ReportDefinition>().OrderBy(x => x.ReportKey).ToList();
        return Ok(items);
    }

    [HttpGet("{key}")]
    public ActionResult<ReportDefinition> GetByKey(string key)
    {
        if (!IsKey(key))
        {
            return BadRequest(new { message = "ReportKey format is invalid." });
        }

        var item = _db.Queryable<ReportDefinition>().First(x => x.ReportKey == key);
        return item is null ? NotFound() : Ok(item);
    }

    [HttpPost]
    public ActionResult<ReportDefinition> Create([FromBody] ReportDefinitionUpsertRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.ReportKey))
        {
            return BadRequest(new { message = "ReportKey is required." });
        }

        var key = request.ReportKey.Trim();
        if (!IsKey(key))
        {
            return BadRequest(new { message = "ReportKey format is invalid." });
        }

        if (string.IsNullOrWhiteSpace(request.DslJson))
        {
            return BadRequest(new { message = "DslJson is required." });
        }

        if (!TryParseDsl(request.DslJson, out var parseError))
        {
            return BadRequest(new { message = "DslJson is invalid.", detail = parseError });
        }

        var exists = _db.Queryable<ReportDefinition>().Any(x => x.ReportKey == key);
        if (exists)
        {
            return Conflict(new { message = "ReportKey already exists." });
        }

        var entity = new ReportDefinition
        {
            Id = Guid.NewGuid(),
            ReportKey = key,
            Title = request.Title,
            DslJson = request.DslJson,
            Version = request.Version,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _db.Insertable(entity).ExecuteCommand();
        return Created($"/api/reports/{entity.ReportKey}", entity);
    }

    [HttpPut("{key}")]
    public ActionResult<ReportDefinition> Update(string key, [FromBody] ReportDefinitionUpsertRequest request)
    {
        if (!IsKey(key))
        {
            return BadRequest(new { message = "ReportKey format is invalid." });
        }

        var item = _db.Queryable<ReportDefinition>().First(x => x.ReportKey == key);
        if (item is null)
        {
            return NotFound();
        }

        if (!string.IsNullOrWhiteSpace(request.DslJson) && !TryParseDsl(request.DslJson, out var parseError))
        {
            return BadRequest(new { message = "DslJson is invalid.", detail = parseError });
        }

        item.Title = request.Title ?? item.Title;
        item.DslJson = string.IsNullOrWhiteSpace(request.DslJson) ? item.DslJson : request.DslJson;
        item.Version = request.Version <= 0 ? item.Version : request.Version;
        item.UpdatedAt = DateTime.UtcNow;

        _db.Updateable(item).ExecuteCommand();
        return Ok(item);
    }

    [HttpDelete("{key}")]
    public IActionResult Delete(string key)
    {
        if (!IsKey(key))
        {
            return BadRequest(new { message = "ReportKey format is invalid." });
        }

        var count = _db.Deleteable<ReportDefinition>().Where(x => x.ReportKey == key).ExecuteCommand();
        return count == 0 ? NotFound() : NoContent();
    }

    private static bool IsKey(string key)
    {
        return ReportDslValidator.IsKey(key);
    }

    private static bool TryParseDsl(string json, out string? error)
    {
        try
        {
            using var _ = JsonDocument.Parse(json);
            error = null;
            return true;
        }
        catch (Exception ex)
        {
            error = ex.Message;
            return false;
        }
    }
}

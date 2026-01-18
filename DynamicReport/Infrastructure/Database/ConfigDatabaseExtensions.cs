using DynamicReport.Infrastructure.Database.Entities;
using Npgsql;
using SqlSugar;

namespace DynamicReport.Infrastructure.Database;

public sealed class ConfigDatabaseOptions
{
    public bool AutoMigrate { get; set; } = true;
    public bool SeedSampleData { get; set; } = false;
}

public static class ConfigDatabaseExtensions
{
    public static IServiceCollection AddConfigDatabase(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("ConfigDb");
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException("Missing connection string 'ConfigDb'.");
        }

        services.AddSingleton<ISqlSugarClient>(_ =>
        {
            var config = new ConnectionConfig
            {
                ConnectionString = connectionString,
                DbType = DbType.PostgreSQL,
                IsAutoCloseConnection = true,
                InitKeyType = InitKeyType.Attribute
            };

            return new SqlSugarClient(config);
        });

        var options = configuration.GetSection("ConfigDatabase").Get<ConfigDatabaseOptions>() ?? new ConfigDatabaseOptions();
        services.AddSingleton(options);

        return services;
    }

    public static void MigrateConfigDatabase(this IApplicationBuilder app)
    {
        using var scope = app.ApplicationServices.CreateScope();
        var options = scope.ServiceProvider.GetRequiredService<ConfigDatabaseOptions>();
        if (!options.AutoMigrate)
        {
            return;
        }

        var db = scope.ServiceProvider.GetRequiredService<ISqlSugarClient>();
        EnsureDatabaseExists(db.CurrentConnectionConfig.ConnectionString);
        db.CodeFirst.InitTables(
            typeof(ReportDataSource),
            typeof(ReportDefinition),
            typeof(ReportParamTemplate));
    }

    public static void SeedConfigDatabase(this IApplicationBuilder app)
    {
        using var scope = app.ApplicationServices.CreateScope();
        var options = scope.ServiceProvider.GetRequiredService<ConfigDatabaseOptions>();
        if (!options.SeedSampleData)
        {
            return;
        }

        var db = scope.ServiceProvider.GetRequiredService<ISqlSugarClient>();
        var sampleDataSourceKey = "sample_pg";
        if (!db.Queryable<ReportDataSource>().Any(x => x.DataSourceKey == sampleDataSourceKey))
        {
            db.Insertable(new ReportDataSource
            {
                Id = Guid.NewGuid(),
                DataSourceKey = sampleDataSourceKey,
                ProviderType = "postgres",
                ConnectionString = "Host=localhost;Port=5432;Database=sample_db;Username=postgres;Password=CHANGE_ME",
                DisplayName = "Sample PostgreSQL",
                Enabled = false,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            }).ExecuteCommand();
        }

        var sampleReportKey = "sample_sales";
        if (!db.Queryable<ReportDefinition>().Any(x => x.ReportKey == sampleReportKey))
        {
            db.Insertable(new ReportDefinition
            {
                Id = Guid.NewGuid(),
                ReportKey = sampleReportKey,
                Title = "Sample Sales",
                Version = 1,
                DslJson = """
                {
                  "reportId": "sample_sales",
                  "title": "Sample Sales",
                  "globalParams": [],
                  "datasets": [
                    {
                      "id": "ds_sales",
                      "dataSourceKey": "sample_pg",
                      "mainTable": { "name": "orders", "alias": "o" },
                      "joins": [],
                      "queryLogic": { "filters": [], "groupBy": [], "orderBy": [] },
                      "fields": [
                        { "source": "o.id", "alias": "id", "dataType": "int" },
                        { "source": "o.amount", "alias": "amount", "dataType": "decimal" }
                      ]
                    }
                  ],
                  "components": []
                }
                """
            }).ExecuteCommand();
        }
    }

    private static void EnsureDatabaseExists(string connectionString)
    {
        var builder = new NpgsqlConnectionStringBuilder(connectionString);
        var databaseName = builder.Database;
        if (string.IsNullOrWhiteSpace(databaseName))
        {
            throw new InvalidOperationException("ConfigDb connection string must specify a database name.");
        }

        var adminBuilder = new NpgsqlConnectionStringBuilder(connectionString)
        {
            Database = "postgres"
        };

        using var connection = new NpgsqlConnection(adminBuilder.ConnectionString);
        connection.Open();

        using var existsCommand = connection.CreateCommand();
        existsCommand.CommandText = "SELECT 1 FROM pg_database WHERE datname = @name";
        existsCommand.Parameters.AddWithValue("name", databaseName);
        var exists = existsCommand.ExecuteScalar() != null;
        if (exists)
        {
            return;
        }

        using var createCommand = connection.CreateCommand();
        createCommand.CommandText = $"CREATE DATABASE \"{databaseName.Replace("\"", "\"\"")}\"";
        createCommand.ExecuteNonQuery();
    }
}

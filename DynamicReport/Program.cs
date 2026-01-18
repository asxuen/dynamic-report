using DynamicReport.Application.Ai;
using DynamicReport.Application.Query;
using DynamicReport.Infrastructure.Database;
using DynamicReport.Infrastructure.Query;

var builder = WebApplication.CreateBuilder(args);

builder.Configuration.AddJsonFile("appsettings.Local.json", optional: true, reloadOnChange: true);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHttpClient();
builder.Services.Configure<AiProxyOptions>(builder.Configuration.GetSection(AiProxyOptions.SectionName));
builder.Services.AddConfigDatabase(builder.Configuration);
builder.Services.AddScoped<IQueryExecutor, SqlSugarQueryExecutor>();

var app = builder.Build();

app.MigrateConfigDatabase();
app.SeedConfigDatabase();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.MapControllers();

app.Run();

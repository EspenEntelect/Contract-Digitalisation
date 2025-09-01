using contractdigitalisation_api.DTOs;
using contractdigitalisation_api.Models;
using contractdigitalisation_api.Repository;
using contractdigitalisation_api.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.AddServiceDefaults();

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddDbContext<ContractManagementContext>(options => options
        .UseSqlServer(builder.Configuration["ConnectionStrings:DefaultConnection"])
        .LogTo(Console.WriteLine, LogLevel.Information) // log SQL to console. TODO Remove after development
        .EnableSensitiveDataLogging());
builder.Services.AddScoped<IStatusRepository, StatusRepository>();
builder.Services.AddScoped<IContractRepository, ContractRepository>();
builder.Services.AddScoped<IContractSignatoryRepository, ContractSignatoryRepository>();
// Program.cs
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAllOrigins",
        builder =>
        {
            builder.AllowAnyOrigin() // Allows all origins
                   .AllowAnyMethod() // Allows all HTTP methods (GET, POST, PUT, DELETE, etc.)
                   .AllowAnyHeader(); // Allows all request headers
        });
});

var app = builder.Build();

app.MapDefaultEndpoints();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAllOrigins");
app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

//TODO Remove this. It is just for logging the context file
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<ContractManagementContext>();

    // Trigger model creation (and your OnModelCreating logic)
    _ = dbContext.Model;
}

app.Run();

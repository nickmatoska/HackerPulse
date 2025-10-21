using HackerPulse.Application.Handlers;
using HackerPulse.Infrastructure.Extensions;
using HackerPulse.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add infrastructure services
builder.Services.AddInfrastructure();

// Register query handlers
builder.Services.AddScoped<GetStoriesQueryHandler>();
builder.Services.AddScoped<GetStoryByIdQueryHandler>();

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngularApp");
app.UseAuthorization();
app.MapControllers();

// Initialize cache on startup
using (var scope = app.Services.CreateScope())
{
    var storyRepository = scope.ServiceProvider.GetRequiredService<HackerPulse.Domain.Interfaces.IStoryRepository>();
    if (storyRepository is HackerPulse.Infrastructure.Repositories.StoryRepository repo)
    {
        await repo.RefreshCacheAsync();
    }
}

app.Run();

public partial class Program { }
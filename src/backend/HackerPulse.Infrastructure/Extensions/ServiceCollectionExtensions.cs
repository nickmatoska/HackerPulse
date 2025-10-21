using HackerPulse.Application.Mapping;
using HackerPulse.Domain.Interfaces;
using HackerPulse.Infrastructure.Clients;
using HackerPulse.Infrastructure.Repositories;
using Mapster;
using Microsoft.Extensions.DependencyInjection;

namespace HackerPulse.Infrastructure.Extensions;

/// <summary>
/// Extension methods for dependency injection
/// </summary>
public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        // Register HTTP client
        services.AddHttpClient<IHackerNewsClient, HackerNewsClient>();

        // Register repository
        services.AddScoped<IStoryRepository, StoryRepository>();

        // Register memory cache
        services.AddMemoryCache();

        // Configure Mapster
        TypeAdapterConfig.GlobalSettings.Scan(typeof(MappingProfile).Assembly);

        return services;
    }
}

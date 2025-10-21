using HackerPulse.Domain.Common;
using HackerPulse.Domain.Entities;
using HackerPulse.Domain.Interfaces;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;

namespace HackerPulse.Infrastructure.Repositories;

/// <summary>
/// Story repository with caching implementation
/// </summary>
public class StoryRepository : IStoryRepository
{
    private readonly IHackerNewsClient _hackerNewsClient;
    private readonly IMemoryCache _cache;
    private readonly ILogger<StoryRepository> _logger;
    private const string CacheKey = "newest_stories";
    private const int CacheExpirationMinutes = 5;

    public StoryRepository(
        IHackerNewsClient hackerNewsClient,
        IMemoryCache cache,
        ILogger<StoryRepository> logger)
    {
        _hackerNewsClient = hackerNewsClient;
        _cache = cache;
        _logger = logger;
    }

    public async Task<PagedResult<Story>> GetStoriesAsync(int page, int pageSize, string? searchQuery = null)
    {
        var stories = await GetCachedStoriesAsync();
        
        // Apply search filter if provided
        if (!string.IsNullOrWhiteSpace(searchQuery))
        {
            stories = stories.Where(s => s.Title.Contains(searchQuery, StringComparison.OrdinalIgnoreCase)).ToList();
        }

        // Apply pagination
        var totalCount = stories.Count;
        var pagedStories = stories
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        return new PagedResult<Story>
        {
            Items = pagedStories,
            TotalCount = totalCount,
            Page = page,
            PageSize = pageSize
        };
    }

    public async Task<Story?> GetStoryByIdAsync(int id)
    {
        var stories = await GetCachedStoriesAsync();
        return stories.FirstOrDefault(s => s.Id == id);
    }

    public async Task RefreshCacheAsync()
    {
        try
        {
            var storyIds = await _hackerNewsClient.GetNewestStoryIdsAsync();
            var stories = new List<Story>();

            // Fetch stories in parallel (limit to first 100 for performance)
            var tasks = storyIds.Take(100).Select(async id =>
            {
                var story = await _hackerNewsClient.GetStoryByIdAsync(id);
                return story;
            });

            var results = await Task.WhenAll(tasks);
            stories.AddRange(results.Where(s => s != null)!);

            _cache.Set(CacheKey, stories, TimeSpan.FromMinutes(CacheExpirationMinutes));
            _logger.LogInformation("Cache refreshed with {Count} stories", stories.Count);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error refreshing cache");
        }
    }

    private async Task<List<Story>> GetCachedStoriesAsync()
    {
        if (_cache.TryGetValue(CacheKey, out List<Story>? cachedStories) && cachedStories != null)
        {
            return cachedStories;
        }

        // If not in cache, refresh and return
        await RefreshCacheAsync();
        _cache.TryGetValue(CacheKey, out cachedStories);
        return cachedStories ?? new List<Story>();
    }
}

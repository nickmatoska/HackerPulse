using HackerPulse.Domain.Entities;
using HackerPulse.Domain.Interfaces;
using Microsoft.Extensions.Logging;
using System.Text.Json;

namespace HackerPulse.Infrastructure.Clients;

/// <summary>
/// Hacker News API client implementation
/// </summary>
public class HackerNewsClient : IHackerNewsClient
{
    private readonly HttpClient _httpClient;
    private readonly ILogger<HackerNewsClient> _logger;
    private const string BaseUrl = "https://hacker-news.firebaseio.com/v0";

    public HackerNewsClient(HttpClient httpClient, ILogger<HackerNewsClient> logger)
    {
        _httpClient = httpClient;
        _logger = logger;
    }

    public async Task<List<int>> GetNewestStoryIdsAsync()
    {
        try
        {
            var response = await _httpClient.GetStringAsync($"{BaseUrl}/newstories.json");
            var storyIds = JsonSerializer.Deserialize<List<int>>(response);
            return storyIds ?? new List<int>();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching newest story IDs");
            return new List<int>();
        }
    }

    public async Task<Story?> GetStoryByIdAsync(int id)
    {
        try
        {
            var response = await _httpClient.GetStringAsync($"{BaseUrl}/item/{id}.json");
            _logger.LogInformation("Raw response for story {StoryId}: {Response}", id, response);
            
            var story = JsonSerializer.Deserialize<Story>(response);
            _logger.LogInformation("Deserialized story {StoryId}: Title={Title}, By={By}, Score={Score}", 
                id, story?.Title, story?.By, story?.Score);
            
            return story;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching story with ID {StoryId}", id);
            return null;
        }
    }
}

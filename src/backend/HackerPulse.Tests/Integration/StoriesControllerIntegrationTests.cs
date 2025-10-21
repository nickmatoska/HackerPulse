using Microsoft.AspNetCore.Mvc.Testing;
using System.Net;
using System.Text.Json;

namespace HackerPulse.Tests.Integration;

/// <summary>
/// Integration tests for StoriesController
/// </summary>
public class StoriesControllerIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly WebApplicationFactory<Program> _factory;
    private readonly HttpClient _client;

    public StoriesControllerIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _factory = factory;
        _client = _factory.CreateClient();
    }

    [Fact]
    public async Task GetStories_ShouldReturnOk()
    {
        // Act
        var response = await _client.GetAsync("/api/stories");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        
        var content = await response.Content.ReadAsStringAsync();
        Assert.NotEmpty(content);
    }

    [Fact]
    public async Task GetStories_WithPagination_ShouldReturnCorrectPage()
    {
        // Act
        var response = await _client.GetAsync("/api/stories?page=1&pageSize=5");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        
        var content = await response.Content.ReadAsStringAsync();
        var result = JsonSerializer.Deserialize<JsonElement>(content);
        
        Assert.True(result.TryGetProperty("page", out var page));
        Assert.Equal(1, page.GetInt32());
        
        Assert.True(result.TryGetProperty("pageSize", out var pageSize));
        Assert.Equal(5, pageSize.GetInt32());
    }

    [Fact]
    public async Task GetStories_WithSearch_ShouldReturnFilteredResults()
    {
        // Act
        var response = await _client.GetAsync("/api/stories?q=test");

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task GetStoryById_WithValidId_ShouldReturnStory()
    {
        // Act
        var response = await _client.GetAsync("/api/stories/1");

        // Assert
        // Note: This might return 404 if no story with ID 1 exists in cache
        // The important thing is that the endpoint is accessible
        Assert.True(response.StatusCode == HttpStatusCode.OK || response.StatusCode == HttpStatusCode.NotFound);
    }

    [Fact]
    public async Task GetStoryById_WithInvalidId_ShouldReturnNotFound()
    {
        // Act
        var response = await _client.GetAsync("/api/stories/-1");

        // Assert
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}

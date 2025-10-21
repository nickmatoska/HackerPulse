using HackerPulse.Application.DTOs;
using HackerPulse.Application.Handlers;
using HackerPulse.Application.Queries;
using HackerPulse.Domain.Common;
using HackerPulse.Domain.Entities;
using HackerPulse.Domain.Interfaces;
using Moq;

namespace HackerPulse.Tests.Unit;

/// <summary>
/// Unit tests for GetStoriesQueryHandler
/// </summary>
public class GetStoriesQueryHandlerTests
{
    private readonly Mock<IStoryRepository> _mockRepository;
    private readonly GetStoriesQueryHandler _handler;

    public GetStoriesQueryHandlerTests()
    {
        _mockRepository = new Mock<IStoryRepository>();
        _handler = new GetStoriesQueryHandler(_mockRepository.Object);
    }

    [Fact]
    public async Task HandleAsync_ShouldReturnPagedStories()
    {
        // Arrange
        var stories = new List<Story>
        {
            new() { Id = 1, Title = "Test Story 1", Url = "https://example.com/1" },
            new() { Id = 2, Title = "Test Story 2", Url = "https://example.com/2" }
        };

        var pagedResult = new PagedResult<Story>
        {
            Items = stories,
            TotalCount = 2,
            Page = 1,
            PageSize = 20
        };

        _mockRepository.Setup(r => r.GetStoriesAsync(1, 20, null))
                      .ReturnsAsync(pagedResult);

        var query = new GetStoriesQuery { Page = 1, PageSize = 20 };

        // Act
        var result = await _handler.HandleAsync(query);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(2, result.Items.Count);
        Assert.Equal(2, result.TotalCount);
        Assert.Equal(1, result.Page);
        Assert.Equal(20, result.PageSize);
    }

    [Fact]
    public async Task HandleAsync_WithSearchQuery_ShouldFilterStories()
    {
        // Arrange
        var stories = new List<Story>
        {
            new() { Id = 1, Title = "Angular Tutorial", Url = "https://example.com/1" },
            new() { Id = 2, Title = "React Guide", Url = "https://example.com/2" }
        };

        var pagedResult = new PagedResult<Story>
        {
            Items = stories.Where(s => s.Title.Contains("Angular")).ToList(),
            TotalCount = 1,
            Page = 1,
            PageSize = 20
        };

        _mockRepository.Setup(r => r.GetStoriesAsync(1, 20, "Angular"))
                      .ReturnsAsync(pagedResult);

        var query = new GetStoriesQuery { Page = 1, PageSize = 20, SearchQuery = "Angular" };

        // Act
        var result = await _handler.HandleAsync(query);

        // Assert
        Assert.NotNull(result);
        Assert.Single(result.Items);
        Assert.Equal("Angular Tutorial", result.Items.First().Title);
    }
}

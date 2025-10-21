using HackerPulse.Application.DTOs;
using HackerPulse.Application.Handlers;
using HackerPulse.Application.Queries;
using Microsoft.AspNetCore.Mvc;

namespace HackerPulse.API.Controllers;

/// <summary>
/// Stories API controller
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class StoriesController : ControllerBase
{
    private readonly GetStoriesQueryHandler _getStoriesQueryHandler;
    private readonly GetStoryByIdQueryHandler _getStoryByIdQueryHandler;

    public StoriesController(
        GetStoriesQueryHandler getStoriesQueryHandler,
        GetStoryByIdQueryHandler getStoryByIdQueryHandler)
    {
        _getStoriesQueryHandler = getStoriesQueryHandler;
        _getStoryByIdQueryHandler = getStoryByIdQueryHandler;
    }

    /// <summary>
    /// Gets stories with pagination and search
    /// </summary>
    /// <param name="page">Page number (default: 1)</param>
    /// <param name="pageSize">Page size (default: 20)</param>
    /// <param name="q">Search query</param>
    /// <returns>Paged stories result</returns>
    [HttpGet]
    public async Task<ActionResult<PagedResultDto<StoryDto>>> GetStories(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        [FromQuery] string? q = null)
    {
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 100) pageSize = 20;

        var query = new GetStoriesQuery
        {
            Page = page,
            PageSize = pageSize,
            SearchQuery = q
        };

        var result = await _getStoriesQueryHandler.HandleAsync(query);
        return Ok(result);
    }

    /// <summary>
    /// Gets a story by ID
    /// </summary>
    /// <param name="id">Story ID</param>
    /// <returns>Story details</returns>
    [HttpGet("{id}")]
    public async Task<ActionResult<StoryDto>> GetStory(int id)
    {
        var query = new GetStoryByIdQuery { Id = id };
        var story = await _getStoryByIdQueryHandler.HandleAsync(query);

        if (story == null)
        {
            return NotFound();
        }

        return Ok(story);
    }

    /// <summary>
    /// Debug endpoint to test Hacker News API
    /// </summary>
    /// <returns>Raw Hacker News data</returns>
    [HttpGet("debug")]
    public async Task<ActionResult> DebugHackerNews()
    {
        try
        {
            using var scope = HttpContext.RequestServices.CreateScope();
            var hackerNewsClient = scope.ServiceProvider.GetRequiredService<HackerPulse.Domain.Interfaces.IHackerNewsClient>();
            
            var storyIds = await hackerNewsClient.GetNewestStoryIdsAsync();
            var firstStory = await hackerNewsClient.GetStoryByIdAsync(storyIds.FirstOrDefault());
            
            return Ok(new { 
                StoryIdsCount = storyIds.Count, 
                FirstStoryId = storyIds.FirstOrDefault(),
                FirstStory = firstStory 
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new { Error = ex.Message, StackTrace = ex.StackTrace });
        }
    }
}

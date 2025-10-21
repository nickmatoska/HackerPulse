using HackerPulse.Application.DTOs;
using HackerPulse.Application.Queries;
using HackerPulse.Domain.Interfaces;
using Mapster;

namespace HackerPulse.Application.Handlers;

/// <summary>
/// Handler for GetStoriesQuery
/// </summary>
public class GetStoriesQueryHandler
{
    private readonly IStoryRepository _storyRepository;

    public GetStoriesQueryHandler(IStoryRepository storyRepository)
    {
        _storyRepository = storyRepository;
    }

    public async Task<PagedResultDto<StoryDto>> HandleAsync(GetStoriesQuery query)
    {
        var result = await _storyRepository.GetStoriesAsync(query.Page, query.PageSize, query.SearchQuery);
        return result.Adapt<PagedResultDto<StoryDto>>();
    }
}

using HackerPulse.Application.DTOs;
using HackerPulse.Application.Queries;
using HackerPulse.Domain.Interfaces;
using Mapster;

namespace HackerPulse.Application.Handlers;

/// <summary>
/// Handler for GetStoryByIdQuery
/// </summary>
public class GetStoryByIdQueryHandler
{
    private readonly IStoryRepository _storyRepository;

    public GetStoryByIdQueryHandler(IStoryRepository storyRepository)
    {
        _storyRepository = storyRepository;
    }

    public async Task<StoryDto?> HandleAsync(GetStoryByIdQuery query)
    {
        var story = await _storyRepository.GetStoryByIdAsync(query.Id);
        return story?.Adapt<StoryDto>();
    }
}

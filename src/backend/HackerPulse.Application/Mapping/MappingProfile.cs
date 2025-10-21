using HackerPulse.Application.DTOs;
using HackerPulse.Domain.Common;
using HackerPulse.Domain.Entities;
using Mapster;

namespace HackerPulse.Application.Mapping;

/// <summary>
/// Mapster mapping profile
/// </summary>
public class MappingProfile : IRegister
{
    public void Register(TypeAdapterConfig config)
    {
        // Story to StoryDto mapping
        config.NewConfig<Story, StoryDto>()
            .Map(dest => dest.UnixTime, src => src.UnixTime);

        // PagedResult to PagedResultDto mapping
        config.NewConfig<PagedResult<Story>, PagedResultDto<StoryDto>>()
            .Map(dest => dest.Items, src => src.Items.Adapt<List<StoryDto>>());
    }
}

using HackerPulse.Application.DTOs;

namespace HackerPulse.Application.Queries;

/// <summary>
/// Query to get stories with pagination and search
/// </summary>
public class GetStoriesQuery
{
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 20;
    public string? SearchQuery { get; set; }
}

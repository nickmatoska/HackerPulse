using HackerPulse.Domain.Common;
using HackerPulse.Domain.Entities;

namespace HackerPulse.Domain.Interfaces;

/// <summary>
/// Repository interface for story operations
/// </summary>
public interface IStoryRepository
{
    /// <summary>
    /// Gets stories with pagination and search
    /// </summary>
    /// <param name="page">Page number (1-based)</param>
    /// <param name="pageSize">Number of items per page</param>
    /// <param name="searchQuery">Optional search query</param>
    /// <returns>Paged stories result</returns>
    Task<PagedResult<Story>> GetStoriesAsync(int page, int pageSize, string? searchQuery = null);

    /// <summary>
    /// Gets a story by ID
    /// </summary>
    /// <param name="id">Story ID</param>
    /// <returns>Story or null if not found</returns>
    Task<Story?> GetStoryByIdAsync(int id);

    /// <summary>
    /// Refreshes the cache with latest stories
    /// </summary>
    Task RefreshCacheAsync();
}

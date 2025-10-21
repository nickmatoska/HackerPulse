using HackerPulse.Domain.Entities;

namespace HackerPulse.Domain.Interfaces;

/// <summary>
/// Interface for Hacker News API client
/// </summary>
public interface IHackerNewsClient
{
    /// <summary>
    /// Gets the newest story IDs
    /// </summary>
    /// <returns>List of story IDs</returns>
    Task<List<int>> GetNewestStoryIdsAsync();

    /// <summary>
    /// Gets a story by ID
    /// </summary>
    /// <param name="id">Story ID</param>
    /// <returns>Story details</returns>
    Task<Story?> GetStoryByIdAsync(int id);
}

using System.Text.Json.Serialization;

namespace HackerPulse.Application.DTOs;

/// <summary>
/// Data Transfer Object for Story
/// </summary>
public class StoryDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Url { get; set; }
    public string By { get; set; } = string.Empty;
    public int Score { get; set; }
    
    [JsonPropertyName("time")]
    public long UnixTime { get; set; }
    
    [JsonIgnore]
    public DateTime Time => DateTimeOffset.FromUnixTimeSeconds(UnixTime).DateTime;
    
    public int Descendants { get; set; }
    public List<int> Kids { get; set; } = new();
    public string Type { get; set; } = "story";
}

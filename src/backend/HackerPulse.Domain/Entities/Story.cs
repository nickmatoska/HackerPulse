using System.Text.Json.Serialization;

namespace HackerPulse.Domain.Entities;

/// <summary>
/// Represents a Hacker News story
/// </summary>
public class Story
{
    [JsonPropertyName("id")]
    public int Id { get; set; }
    
    [JsonPropertyName("title")]
    public string Title { get; set; } = string.Empty;
    
    [JsonPropertyName("url")]
    public string? Url { get; set; }
    
    [JsonPropertyName("by")]
    public string By { get; set; } = string.Empty;
    
    [JsonPropertyName("score")]
    public int Score { get; set; }
    
    [JsonPropertyName("time")]
    public long UnixTime { get; set; }
    
    [JsonIgnore]
    public DateTime Time => DateTimeOffset.FromUnixTimeSeconds(UnixTime).DateTime;
    
    [JsonPropertyName("descendants")]
    public int Descendants { get; set; }
    
    [JsonPropertyName("kids")]
    public List<int> Kids { get; set; } = new();
    
    [JsonPropertyName("type")]
    public string Type { get; set; } = "story";
}

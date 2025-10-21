import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoriesResponse, Story, StoriesQuery } from '../models/story.model';

/**
 * Service for managing story data and API calls
 */
@Injectable({
  providedIn: 'root'
})
export class StoryService {
  private readonly apiUrl = 'https://localhost:7042/api/stories';

  constructor(private http: HttpClient) {}

  /**
   * Get stories with pagination and search
   * @param query Query parameters for fetching stories
   * @returns Observable of stories response
   */
  getStories(query: StoriesQuery = {}): Observable<StoriesResponse> {
    let params = new HttpParams();
    
    if (query.page) {
      params = params.set('page', query.page.toString());
    }
    
    if (query.pageSize) {
      params = params.set('pageSize', query.pageSize.toString());
    }
    
    if (query.q) {
      params = params.set('q', query.q);
    }

    return this.http.get<StoriesResponse>(this.apiUrl, { params });
  }

  /**
   * Get a single story by ID
   * @param id Story ID
   * @returns Observable of story
   */
  getStoryById(id: number): Observable<Story> {
    return this.http.get<Story>(`${this.apiUrl}/${id}`);
  }

  /**
   * Format time for display (e.g., "2h ago", "1d ago")
   * @param timestamp Unix timestamp
   * @returns Formatted time string
   */
  formatTime(timestamp: number): string {
    const now = Date.now() / 1000;
    const diff = now - timestamp;
    
    if (diff < 60) {
      return 'just now';
    } else if (diff < 3600) {
      const minutes = Math.floor(diff / 60);
      return `${minutes}m ago`;
    } else if (diff < 86400) {
      const hours = Math.floor(diff / 3600);
      return `${hours}h ago`;
    } else {
      const days = Math.floor(diff / 86400);
      return `${days}d ago`;
    }
  }

  /**
   * Extract domain from URL
   * @param url Full URL
   * @returns Domain name or empty string
   */
  getDomain(url?: string): string {
    if (!url) return '';
    
    try {
      const urlObj = new URL(url);
      return urlObj.hostname.replace('www.', '');
    } catch {
      return '';
    }
  }
}

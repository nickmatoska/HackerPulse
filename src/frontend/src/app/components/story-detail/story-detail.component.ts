import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoryService } from '../../services/story.service';
import { Story } from '../../models/story.model';

/**
 * Story detail component showing full story information and comments
 */
@Component({
  selector: 'app-story-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './story-detail.component.html',
  styleUrls: ['./story-detail.component.css']
})
export class StoryDetailComponent implements OnInit {
  @Input() storyId!: number;
  @Output() backToStories = new EventEmitter<void>();
  
  story: Story | null = null;
  loading = false;
  error: string | null = null;

  constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    if (this.storyId) {
      this.loadStory();
    }
  }

  /**
   * Load story details
   */
  loadStory(): void {
    this.loading = true;
    this.error = null;

    this.storyService.getStoryById(this.storyId).subscribe({
      next: (story) => {
        this.story = story;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load story details.';
        this.loading = false;
        console.error('Error loading story:', error);
      }
    });
  }

  /**
   * Format time for display
   * @param timestamp Unix timestamp
   * @returns Formatted time string
   */
  formatTime(timestamp: number): string {
    return this.storyService.formatTime(timestamp);
  }

  /**
   * Get domain from URL
   * @param url Full URL
   * @returns Domain name
   */
  getDomain(url?: string): string {
    return this.storyService.getDomain(url);
  }

  /**
   * Handle external link click
   * @param url External URL
   */
  onExternalLinkClick(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /**
   * Go back to stories list
   */
  goBack(): void {
    this.backToStories.emit();
  }
}

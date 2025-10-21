import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StoryService } from '../../services/story.service';
import { Story, StoriesResponse } from '../../models/story.model';
import { StoryDetailComponent } from '../story-detail/story-detail.component';

/**
 * Stories list component with search and pagination
 */
@Component({
  selector: 'app-stories-list',
  standalone: true,
  imports: [CommonModule, FormsModule, StoryDetailComponent],
  templateUrl: './stories-list.component.html',
  styleUrls: ['./stories-list.component.css']
})
export class StoriesListComponent implements OnInit {
  stories: Story[] = [];
  loading = false;
  error: string | null = null;
  
  // Pagination
  currentPage = 1;
  pageSize = 20;
  totalPages = 0;
  totalCount = 0;
  hasNextPage = false;
  hasPreviousPage = false;
  
  // Search
  searchQuery = '';
  searchInput = '';
  private searchTimeout: any;
  
  // Page size options
  pageSizeOptions = [10, 20, 50, 100];
  
  // Story detail view
  selectedStoryId: number | null = null;
  showStoryDetail = false;

  constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    this.loadStories();
  }

  /**
   * Load stories from the API
   */
  loadStories(): void {
    this.loading = true;
    this.error = null;

    const query = {
      page: this.currentPage,
      pageSize: this.pageSize,
      q: this.searchQuery || undefined
    };

    this.storyService.getStories(query).subscribe({
      next: (response: StoriesResponse) => {
        this.stories = response.items;
        this.totalPages = response.totalPages;
        this.totalCount = response.totalCount;
        this.hasNextPage = response.hasNextPage;
        this.hasPreviousPage = response.hasPreviousPage;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load stories. Please try again.';
        this.loading = false;
        console.error('Error loading stories:', error);
      }
    });
  }

  /**
   * Search for stories
   */
  search(): void {
    this.searchQuery = this.searchInput.trim();
    this.currentPage = 1; // Reset to first page when searching
    this.loadStories();
  }

  /**
   * Handle search input changes for real-time search
   */
  onSearchInputChange(): void {
    // Clear existing timeout
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    // Set new timeout for debounced search
    this.searchTimeout = setTimeout(() => {
      this.search();
    }, 500); // 500ms delay for real-time search
  }

  /**
   * Clear search and reload stories
   */
  clearSearch(): void {
    this.searchInput = '';
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadStories();
  }

  /**
   * Handle search input key press
   * @param event Keyboard event
   */
  onSearchKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.search();
    }
  }

  /**
   * Go to next page
   */
  nextPage(): void {
    if (this.hasNextPage) {
      this.currentPage++;
      this.loadStories();
    }
  }

  /**
   * Go to previous page
   */
  previousPage(): void {
    if (this.hasPreviousPage) {
      this.currentPage--;
      this.loadStories();
    }
  }

  /**
   * Go to specific page
   * @param page Page number
   */
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.currentPage = page;
      this.loadStories();
    }
  }

  /**
   * Change page size and reload
   * @param newPageSize New page size
   */
  onPageSizeChange(newPageSize: number): void {
    this.pageSize = newPageSize;
    this.currentPage = 1; // Reset to first page
    this.loadStories();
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
   * Handle story click
   * @param story Story object
   */
  onStoryClick(story: Story): void {
    if (story.url) {
      // For stories with URLs, open external link
      window.open(story.url, '_blank', 'noopener,noreferrer');
    } else {
      // For stories without URLs, show story details
      this.showStoryDetails(story.id);
    }
  }

  /**
   * Show story details
   * @param storyId Story ID
   */
  showStoryDetails(storyId: number): void {
    this.selectedStoryId = storyId;
    this.showStoryDetail = true;
  }

  /**
   * Hide story details and return to list
   */
  hideStoryDetails(): void {
    this.showStoryDetail = false;
    this.selectedStoryId = null;
  }

  /**
   * Get page numbers for pagination display
   * @returns Array of page numbers to display
   */
  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(this.totalPages, startPage + maxVisiblePages - 1);
    
    // Adjust start page if we're near the end
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  /**
   * Track by function for story list
   * @param index Index
   * @param story Story object
   * @returns Story ID for tracking
   */
  trackByStoryId(index: number, story: Story): number {
    return story.id;
  }

  /**
   * Track by function for page numbers
   * @param index Index
   * @param page Page number
   * @returns Page number for tracking
   */
  trackByPageNumber(index: number, page: number): number {
    return page;
  }

  /**
   * Math.min function for template
   */
  Math = Math;
}

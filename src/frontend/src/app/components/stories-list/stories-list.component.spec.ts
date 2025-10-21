import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { StoriesListComponent } from './stories-list.component';
import { StoryService } from '../../services/story.service';
import { StoriesResponse, Story } from '../../models/story.model';

describe('StoriesListComponent', () => {
  let component: StoriesListComponent;
  let fixture: ComponentFixture<StoriesListComponent>;
  let storyService: jasmine.SpyObj<StoryService>;

  const mockStories: Story[] = [
    {
      id: 1,
      title: 'Test Story 1',
      url: 'https://example.com/1',
      score: 100,
      by: 'user1',
      time: Date.now() / 1000,
      descendants: 5,
      type: 'story'
    },
    {
      id: 2,
      title: 'Test Story 2',
      score: 50,
      by: 'user2',
      time: Date.now() / 1000,
      descendants: 0,
      type: 'story'
    }
  ];

  const mockResponse: StoriesResponse = {
    items: mockStories,
    totalCount: 2,
    page: 1,
    pageSize: 20,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false
  };

  beforeEach(async () => {
    const storyServiceSpy = jasmine.createSpyObj('StoryService', ['getStories', 'formatTime', 'getDomain']);

    await TestBed.configureTestingModule({
      imports: [
        StoriesListComponent,
        HttpClientTestingModule,
        FormsModule
      ],
      providers: [
        { provide: StoryService, useValue: storyServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StoriesListComponent);
    component = fixture.componentInstance;
    storyService = TestBed.inject(StoryService) as jasmine.SpyObj<StoryService>;

    // Setup default spy returns
    storyService.getStories.and.returnValue(of(mockResponse));
    storyService.formatTime.and.returnValue('2h ago');
    storyService.getDomain.and.returnValue('example.com');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load stories on init', () => {
    fixture.detectChanges();

    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 1,
      pageSize: 20,
      q: undefined
    });
    expect(component.stories).toEqual(mockStories);
    expect(component.loading).toBeFalse();
  });

  it('should handle search', () => {
    component.searchInput = 'test query';
    component.search();

    expect(component.searchQuery).toBe('test query');
    expect(component.currentPage).toBe(1);
    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 1,
      pageSize: 20,
      q: 'test query'
    });
  });

  it('should clear search', () => {
    component.searchInput = 'test';
    component.searchQuery = 'test';
    component.currentPage = 3;

    component.clearSearch();

    expect(component.searchInput).toBe('');
    expect(component.searchQuery).toBe('');
    expect(component.currentPage).toBe(1);
    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 1,
      pageSize: 20,
      q: undefined
    });
  });

  it('should handle search key press', () => {
    spyOn(component, 'search');
    component.searchInput = 'test';

    const event = new KeyboardEvent('keypress', { key: 'Enter' });
    component.onSearchKeyPress(event);

    expect(component.search).toHaveBeenCalled();
  });

  it('should not search on non-Enter key press', () => {
    spyOn(component, 'search');

    const event = new KeyboardEvent('keypress', { key: 'Space' });
    component.onSearchKeyPress(event);

    expect(component.search).not.toHaveBeenCalled();
  });

  it('should navigate to next page', () => {
    component.hasNextPage = true;
    component.currentPage = 1;

    component.nextPage();

    expect(component.currentPage).toBe(2);
    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 2,
      pageSize: 20,
      q: undefined
    });
  });

  it('should not navigate to next page when disabled', () => {
    component.hasNextPage = false;
    component.currentPage = 1;

    component.nextPage();

    expect(component.currentPage).toBe(1);
  });

  it('should navigate to previous page', () => {
    component.hasPreviousPage = true;
    component.currentPage = 2;

    component.previousPage();

    expect(component.currentPage).toBe(1);
    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 1,
      pageSize: 20,
      q: undefined
    });
  });

  it('should not navigate to previous page when disabled', () => {
    component.hasPreviousPage = false;
    component.currentPage = 1;

    component.previousPage();

    expect(component.currentPage).toBe(1);
  });

  it('should go to specific page', () => {
    component.totalPages = 5;
    component.currentPage = 1;

    component.goToPage(3);

    expect(component.currentPage).toBe(3);
    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 3,
      pageSize: 20,
      q: undefined
    });
  });

  it('should not go to invalid pages', () => {
    component.totalPages = 5;
    component.currentPage = 3;

    component.goToPage(0); // Too low
    expect(component.currentPage).toBe(3);

    component.goToPage(6); // Too high
    expect(component.currentPage).toBe(3);

    component.goToPage(3); // Same page
    expect(component.currentPage).toBe(3);
  });

  it('should change page size', () => {
    component.currentPage = 3;
    component.pageSize = 20;

    component.onPageSizeChange(50);

    expect(component.pageSize).toBe(50);
    expect(component.currentPage).toBe(1);
    expect(storyService.getStories).toHaveBeenCalledWith({
      page: 1,
      pageSize: 50,
      q: undefined
    });
  });

  it('should handle story click with URL', () => {
    spyOn(window, 'open');
    const story: Story = {
      id: 1,
      title: 'Test',
      url: 'https://example.com',
      score: 100,
      by: 'user',
      time: Date.now() / 1000,
      descendants: 0,
      type: 'story'
    };

    component.onStoryClick(story);

    expect(window.open).toHaveBeenCalledWith('https://example.com', '_blank');
  });

  it('should not open window for story without URL', () => {
    spyOn(window, 'open');
    const story: Story = {
      id: 1,
      title: 'Test',
      score: 100,
      by: 'user',
      time: Date.now() / 1000,
      descendants: 0,
      type: 'story'
    };

    component.onStoryClick(story);

    expect(window.open).not.toHaveBeenCalled();
  });

  it('should handle API errors', () => {
    storyService.getStories.and.returnValue(throwError(() => new Error('API Error')));

    fixture.detectChanges();

    expect(component.error).toBe('Failed to load stories. Please try again.');
    expect(component.loading).toBeFalse();
  });

  it('should generate correct page numbers', () => {
    component.currentPage = 5;
    component.totalPages = 10;

    const pages = component.getPageNumbers();

    expect(pages).toEqual([3, 4, 5, 6, 7]);
  });

  it('should handle edge cases for page numbers', () => {
    component.totalPages = 3;
    
    component.currentPage = 1;
    expect(component.getPageNumbers()).toEqual([1, 2, 3]);
    
    component.currentPage = 3;
    expect(component.getPageNumbers()).toEqual([1, 2, 3]);
  });

  it('should track by story ID', () => {
    const story: Story = { id: 123 } as Story;
    expect(component.trackByStoryId(0, story)).toBe(123);
  });

  it('should track by page number', () => {
    expect(component.trackByPageNumber(0, 5)).toBe(5);
  });

  it('should format time using service', () => {
    const timestamp = 1234567890;
    component.formatTime(timestamp);

    expect(storyService.formatTime).toHaveBeenCalledWith(timestamp);
  });

  it('should get domain using service', () => {
    const url = 'https://example.com';
    component.getDomain(url);

    expect(storyService.getDomain).toHaveBeenCalledWith(url);
  });
});

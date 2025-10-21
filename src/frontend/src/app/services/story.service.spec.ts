import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { StoryService } from './story.service';
import { StoriesResponse, Story } from '../models/story.model';

describe('StoryService', () => {
  let service: StoryService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [StoryService]
    });
    service = TestBed.inject(StoryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getStories', () => {
    it('should fetch stories with default parameters', () => {
      const mockResponse: StoriesResponse = {
        items: [
          {
            id: 1,
            title: 'Test Story',
            url: 'https://example.com',
            score: 100,
            by: 'testuser',
            time: Date.now() / 1000,
            descendants: 5,
            type: 'story'
          }
        ],
        totalCount: 1,
        page: 1,
        pageSize: 20,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false
      };

      service.getStories().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne('https://localhost:7000/api/stories');
      expect(req.request.method).toBe('GET');
      expect(req.request.params.has('page')).toBeFalsy();
      expect(req.request.params.has('pageSize')).toBeFalsy();
      expect(req.request.params.has('q')).toBeFalsy();
      req.flush(mockResponse);
    });

    it('should fetch stories with query parameters', () => {
      const mockResponse: StoriesResponse = {
        items: [],
        totalCount: 0,
        page: 2,
        pageSize: 10,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: true
      };

      const query = { page: 2, pageSize: 10, q: 'test' };

      service.getStories(query).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(req => 
        req.url === 'https://localhost:7000/api/stories' &&
        req.params.get('page') === '2' &&
        req.params.get('pageSize') === '10' &&
        req.params.get('q') === 'test'
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getStoryById', () => {
    it('should fetch a single story by ID', () => {
      const mockStory: Story = {
        id: 123,
        title: 'Single Story',
        url: 'https://example.com/story',
        score: 50,
        by: 'author',
        time: Date.now() / 1000,
        descendants: 10,
        type: 'story'
      };

      service.getStoryById(123).subscribe(story => {
        expect(story).toEqual(mockStory);
      });

      const req = httpMock.expectOne('https://localhost:7000/api/stories/123');
      expect(req.request.method).toBe('GET');
      req.flush(mockStory);
    });
  });

  describe('formatTime', () => {
    it('should format recent timestamps correctly', () => {
      const now = Date.now() / 1000;
      
      expect(service.formatTime(now - 30)).toBe('just now');
      expect(service.formatTime(now - 90)).toBe('1m ago');
      expect(service.formatTime(now - 3600)).toBe('1h ago');
      expect(service.formatTime(now - 86400)).toBe('1d ago');
    });
  });

  describe('getDomain', () => {
    it('should extract domain from URL', () => {
      expect(service.getDomain('https://www.example.com/path')).toBe('example.com');
      expect(service.getDomain('https://example.com')).toBe('example.com');
      expect(service.getDomain('http://subdomain.example.com')).toBe('subdomain.example.com');
    });

    it('should handle invalid URLs', () => {
      expect(service.getDomain('invalid-url')).toBe('');
      expect(service.getDomain('')).toBe('');
      expect(service.getDomain(undefined)).toBe('');
    });
  });
});

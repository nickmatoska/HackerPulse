/**
 * Story model interface matching the backend DTO
 */
export interface Story {
  id: number;
  title: string;
  url?: string;
  score: number;
  by: string;
  time: number;
  descendants: number;
  type: string;
}

/**
 * Paged result interface for API responses
 */
export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * API response types
 */
export interface StoriesResponse extends PagedResult<Story> {}

/**
 * Query parameters for fetching stories
 */
export interface StoriesQuery {
  page?: number;
  pageSize?: number;
  q?: string;
}

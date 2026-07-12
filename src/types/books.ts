export type BookStatus = 'reading' | 'want_to_read' | 'finished' | 'dnf';

export type BookFormat = 'physical' | 'ebook' | 'audiobook' | 'unknown';

export interface Book {
  id: string;
  title: string;
  authors: string[];
  coverUrl?: string;
  pageCount?: number;
  isbn?: string;
}

export interface LibraryBook extends Book {
  status: BookStatus;
  currentPage: number;
  addedAt: string;
  finishedAt?: string;
}

/** UI mock book shape aligned with Figma prototype */
export interface BookListItem {
  id: string;
  title: string;
  author: string;
  pageCount: number;
  currentPage: number;
  coverColor: string;
  spineColor: string;
  status?: BookStatus;
}

export interface RecommendationItem {
  id: string;
  title: string;
  author: string;
  pageCount: number;
  year: number;
  rating: number;
  coverColor: string;
  spineColor: string;
  reason: string;
}

export interface BookSearchResult {
  id: string;
  title: string;
  author: string;
  year: number;
  pageCount: number;
  isbn?: string;
  coverColor: string;
  spineColor: string;
}

export type BookStatus = 'want_to_read' | 'reading' | 'finished' | 'paused';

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

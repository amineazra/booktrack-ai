import type { BookListItem } from '@/types/books';

export interface ReadingSessionEntry {
  id: string;
  date: string;
  pagesRead: number;
  minutes: number;
}

export interface BookDetailStats {
  totalReadingMinutes: number;
  avgPagesPerHour: number;
  sessions: ReadingSessionEntry[];
}

const DEFAULT_STATS: BookDetailStats = {
  totalReadingMinutes: 0,
  avgPagesPerHour: 0,
  sessions: [],
};

export const MOCK_BOOK_DETAIL_STATS: Record<string, BookDetailStats> = {
  '1': {
    totalReadingMinutes: 1240,
    avgPagesPerHour: 42,
    sessions: [
      { id: 's1-1', date: '2026-07-12', pagesRead: 28, minutes: 42 },
      { id: 's1-2', date: '2026-07-10', pagesRead: 35, minutes: 55 },
      { id: 's1-3', date: '2026-07-08', pagesRead: 22, minutes: 38 },
    ],
  },
  '2': {
    totalReadingMinutes: 680,
    avgPagesPerHour: 36,
    sessions: [
      { id: 's2-1', date: '2026-06-20', pagesRead: 48, minutes: 72 },
      { id: 's2-2', date: '2026-06-18', pagesRead: 30, minutes: 45 },
    ],
  },
  '3': {
    totalReadingMinutes: 0,
    avgPagesPerHour: 0,
    sessions: [],
  },
  '4': {
    totalReadingMinutes: 420,
    avgPagesPerHour: 34,
    sessions: [
      { id: 's4-1', date: '2026-07-11', pagesRead: 18, minutes: 32 },
      { id: 's4-2', date: '2026-07-05', pagesRead: 24, minutes: 40 },
    ],
  },
  '5': {
    totalReadingMinutes: 920,
    avgPagesPerHour: 39,
    sessions: [
      { id: 's5-1', date: '2026-05-14', pagesRead: 40, minutes: 58 },
      { id: 's5-2', date: '2026-05-12', pagesRead: 36, minutes: 52 },
    ],
  },
  '6': {
    totalReadingMinutes: 310,
    avgPagesPerHour: 28,
    sessions: [{ id: 's6-1', date: '2026-04-02', pagesRead: 20, minutes: 35 }],
  },
};

export function getBookDetailStats(bookId: string): BookDetailStats {
  return MOCK_BOOK_DETAIL_STATS[bookId] ?? DEFAULT_STATS;
}

export function findLibraryBookById(
  books: BookListItem[],
  bookId: string,
): BookListItem | undefined {
  return books.find((book) => book.id === bookId);
}

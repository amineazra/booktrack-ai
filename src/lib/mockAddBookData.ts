import { colors } from './theme';
import type { BookSearchResult } from '@/types/books';

export const MOCK_ADD_BOOK_RESULTS: BookSearchResult[] = [
  {
    id: 'search-1',
    title: 'The Priory of the Orange Tree',
    author: 'Samantha Shannon',
    year: 2019,
    pageCount: 848,
    isbn: '9781408883465',
    coverColor: colors.bookCover.burgundy,
    spineColor: colors.bookSpine.rose,
  },
  {
    id: 'search-2',
    title: 'Circe',
    author: 'Madeline Miller',
    year: 2018,
    pageCount: 393,
    isbn: '9780316556345',
    coverColor: colors.bookCover.navy,
    spineColor: colors.bookSpine.blue,
  },
  {
    id: 'search-3',
    title: 'The Atlas Six',
    author: 'Olivie Blake',
    year: 2022,
    pageCount: 512,
    isbn: '9781250621949',
    coverColor: colors.bookCover.dark,
    spineColor: colors.bookSpine.purple,
  },
  {
    id: 'search-4',
    title: 'Mexican Gothic',
    author: 'Silvia Moreno-Garcia',
    year: 2020,
    pageCount: 301,
    isbn: '9780525620785',
    coverColor: colors.bookCover.forest,
    spineColor: colors.bookSpine.green,
  },
  {
    id: 'search-5',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    year: 2017,
    pageCount: 400,
    isbn: '9781501161933',
    coverColor: colors.bookCover.olive,
    spineColor: colors.bookSpine.olive,
  },
];

export const ADD_BOOK_STATUS_OPTIONS = [
  'want_to_read',
  'reading',
  'finished',
  'dnf',
] as const;

export const ADD_BOOK_FORMAT_OPTIONS = [
  'physical',
  'ebook',
  'audiobook',
  'unknown',
] as const;

export function filterAddBookResults(query: string): BookSearchResult[] {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return MOCK_ADD_BOOK_RESULTS;
  }

  return MOCK_ADD_BOOK_RESULTS.filter(
    (book) =>
      book.title.toLowerCase().includes(normalized) ||
      book.author.toLowerCase().includes(normalized) ||
      book.isbn?.includes(normalized),
  );
}

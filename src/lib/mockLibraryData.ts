import { colors } from './theme';
import type { BookListItem } from '@/types/books';

export const MOCK_LIBRARY_BOOKS: BookListItem[] = [
  {
    id: '1',
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    pageCount: 662,
    currentPage: 412,
    coverColor: colors.bookCover.brown,
    spineColor: colors.bookSpine.gold,
    status: 'reading',
  },
  {
    id: '2',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    pageCount: 272,
    currentPage: 272,
    coverColor: colors.bookCover.navy,
    spineColor: colors.bookSpine.blue,
    status: 'finished',
  },
  {
    id: '3',
    title: 'Babel',
    author: 'R. F. Kuang',
    pageCount: 544,
    currentPage: 0,
    coverColor: colors.bookCover.dark,
    spineColor: colors.bookSpine.purple,
    status: 'want_to_read',
  },
  {
    id: '4',
    title: 'Jonathan Strange & Mr Norrell',
    author: 'Susanna Clarke',
    pageCount: 782,
    currentPage: 150,
    coverColor: colors.bookCover.forest,
    spineColor: colors.bookSpine.green,
    status: 'reading',
  },
  {
    id: '5',
    title: 'The Secret History',
    author: 'Donna Tartt',
    pageCount: 524,
    currentPage: 524,
    coverColor: colors.bookCover.burgundy,
    spineColor: colors.bookSpine.rose,
    status: 'finished',
  },
  {
    id: '6',
    title: 'A Gentleman in Moscow',
    author: 'Amor Towles',
    pageCount: 462,
    currentPage: 210,
    coverColor: colors.bookCover.olive,
    spineColor: colors.bookSpine.olive,
    status: 'dnf',
  },
];

export const LIBRARY_FILTERS = [
  'reading',
  'want_to_read',
  'finished',
  'dnf',
] as const;

export type LibraryFilter = (typeof LIBRARY_FILTERS)[number];

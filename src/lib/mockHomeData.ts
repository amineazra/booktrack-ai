import { colors } from './theme';
import type { BookListItem } from '@/types/books';

export const MOCK_USER = {
  name: 'A.',
};

export const MOCK_HOME_STATS = {
  pagesRead: 47,
  minutesRead: 68,
  streakDays: 14,
};

export const MOCK_CURRENTLY_READING: BookListItem[] = [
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
    id: '4',
    title: 'Jonathan Strange & Mr Norrell',
    author: 'Susanna Clarke',
    pageCount: 782,
    currentPage: 150,
    coverColor: colors.bookCover.forest,
    spineColor: colors.bookSpine.green,
    status: 'reading',
  },
];

export const MOCK_ACTIVE_SESSION_BOOK = MOCK_CURRENTLY_READING[0];

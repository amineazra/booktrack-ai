import { colors } from './theme';
import type { RecommendationItem } from '@/types/books';

export type DiscoverQuickChipKey = 'history' | 'similar' | 'genre' | 'trope';

export const DISCOVER_QUICK_CHIPS: DiscoverQuickChipKey[] = [
  'history',
  'similar',
  'genre',
  'trope',
];

export interface MockDiscoverRecommendation extends Omit<RecommendationItem, 'reason'> {
  reasonKey: string;
}

export const MOCK_DISCOVER_RECOMMENDATIONS: MockDiscoverRecommendation[] = [
  {
    id: 'd1',
    title: 'The Secret History',
    author: 'Donna Tartt',
    pageCount: 524,
    year: 1992,
    rating: 4.2,
    coverColor: colors.bookCover.burgundy,
    spineColor: colors.bookSpine.gold,
    reasonKey: 'discover.reasons.secretHistory',
  },
  {
    id: 'd2',
    title: 'If We Were Villains',
    author: 'M. L. Rio',
    pageCount: 352,
    year: 2016,
    rating: 4.1,
    coverColor: colors.bookCover.dark,
    spineColor: colors.bookSpine.purple,
    reasonKey: 'discover.reasons.villains',
  },
  {
    id: 'd3',
    title: 'Ninth House',
    author: 'Leigh Bardugo',
    pageCount: 461,
    year: 2019,
    rating: 4.0,
    coverColor: colors.bookCover.navy,
    spineColor: colors.bookSpine.blue,
    reasonKey: 'discover.reasons.ninthHouse',
  },
];

export const CHIP_PROMPT_KEYS: Record<DiscoverQuickChipKey, string> = {
  history: 'discover.chipPrompts.history',
  similar: 'discover.chipPrompts.similar',
  genre: 'discover.chipPrompts.genre',
  trope: 'discover.chipPrompts.trope',
};

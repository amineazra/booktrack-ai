import { useMemo, useState, useEffect } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, type RouteProp, type CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { BookCard } from '@/components/books/BookCard';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { SearchInput } from '@/components/ui/SearchInput';
import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  LIBRARY_FILTERS,
  MOCK_LIBRARY_BOOKS,
  type LibraryFilter,
} from '@/lib/mockLibraryData';
import { colors, radius, spacing, typography } from '@/lib/theme';
import type { BookListItem } from '@/types/books';
import type { MainStackParamList, MainTabParamList } from '@/navigation/types';

type LibraryRouteProp = RouteProp<MainTabParamList, 'Library'>;

type LibraryNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Library'>,
  NativeStackNavigationProp<MainStackParamList>
>;

export function LibraryScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<LibraryNavigationProp>();
  const route = useRoute<LibraryRouteProp>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<LibraryFilter>('reading');
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return MOCK_LIBRARY_BOOKS.filter((book) => {
      const matchesFilter = book.status === filter;
      const matchesQuery =
        !normalizedQuery ||
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.author.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  useEffect(() => {
    if (route.params?.showAddSuccess) {
      setShowSuccess(true);
      navigation.setParams({ showAddSuccess: undefined });
      const timer = setTimeout(() => setShowSuccess(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [route.params?.showAddSuccess, navigation]);

  const handleAddBook = () => {
    navigation.navigate('AddBook');
  };

  const renderBook = ({ item }: { item: BookListItem }) => (
    <BookCard
      book={item}
      coverSize="md"
      showStatus
      onPress={() => navigation.navigate('BookDetail', { bookId: item.id })}
    />
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {showSuccess ? (
        <View style={styles.successBanner}>
          <Text style={styles.successIcon}>{t('addBook.successIcon')}</Text>
          <Text style={styles.successText}>{t('addBook.successMessage')}</Text>
        </View>
      ) : null}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <SectionLabel label={t('library.eyebrow')} />
          <Text style={styles.title}>{t('library.title')}</Text>
          <Text style={styles.subtitle}>
            {t('library.bookCount', { count: MOCK_LIBRARY_BOOKS.length })}
          </Text>
        </View>
        <Pressable
          onPress={handleAddBook}
          accessibilityLabel={t('library.addBook')}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        >
          <Text style={styles.addButtonIcon}>{t('library.addBookIcon')}</Text>
        </Pressable>
      </View>

      <View style={styles.searchWrap}>
        <SearchInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('library.searchPlaceholder')}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {LIBRARY_FILTERS.map((status) => (
          <Chip
            key={status}
            label={t(`status.${status}`)}
            active={filter === status}
            onPress={() => setFilter(status)}
            style={styles.chip}
          />
        ))}
      </ScrollView>

      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={renderBook}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon={t('library.emptyIcon')}
            title={t('library.emptyTitle')}
            description={t('library.emptyDescription')}
            actionLabel={t('library.emptyAction')}
            onAction={handleAddBook}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.screen,
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  successIcon: {
    fontSize: typography.size.md,
  },
  successText: {
    flex: 1,
    fontSize: typography.size.sm,
    color: colors.text,
    fontWeight: typography.weight.medium,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  subtitle: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  addButtonIcon: {
    fontSize: typography.size.xl,
    color: colors.onPrimary,
    fontWeight: typography.weight.medium,
    lineHeight: typography.size.xl,
  },
  pressed: {
    opacity: 0.88,
  },
  searchWrap: {
    paddingHorizontal: spacing.screen,
    marginBottom: spacing.lg,
  },
  filters: {
    paddingHorizontal: spacing.screen,
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  chip: {
    marginRight: spacing.sm,
  },
  list: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.section,
    flexGrow: 1,
  },
});

import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AddBookSearchResultCard } from '@/components/books/AddBookSearchResultCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { SearchInput } from '@/components/ui/SearchInput';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TextField } from '@/components/ui/TextField';
import {
  ADD_BOOK_FORMAT_OPTIONS,
  ADD_BOOK_STATUS_OPTIONS,
  filterAddBookResults,
} from '@/lib/mockAddBookData';
import { colors, spacing, typography } from '@/lib/theme';
import type { MainStackParamList } from '@/navigation/types';
import type { BookFormat, BookSearchResult, BookStatus } from '@/types/books';

type Props = NativeStackScreenProps<MainStackParamList, 'AddBook'>;

export function AddBookScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookSearchResult | null>(null);
  const [status, setStatus] = useState<BookStatus>('want_to_read');
  const [format, setFormat] = useState<BookFormat>('physical');
  const [currentPage, setCurrentPage] = useState('');
  const [submitError, setSubmitError] = useState(false);

  const results = useMemo(() => filterAddBookResults(query), [query]);

  const handleSelectBook = (book: BookSearchResult) => {
    setSelectedBook(book);
    setSubmitError(false);
  };

  const handleAddToLibrary = () => {
    if (!selectedBook) {
      setSubmitError(true);
      return;
    }

    navigation.navigate('MainTabs', {
      screen: 'Library',
      params: { showAddSuccess: true },
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          >
            <Text style={styles.backIcon}>{t('addBook.backIcon')}</Text>
            <Text style={styles.backLabel}>{t('addBook.back')}</Text>
          </Pressable>

          <View style={styles.header}>
            <Text style={styles.eyebrow}>{t('addBook.eyebrow')}</Text>
            <Text style={styles.title}>{t('addBook.title')}</Text>
          </View>

          <SearchInput
            value={query}
            onChangeText={setQuery}
            placeholder={t('addBook.searchPlaceholder')}
          />

          <View style={styles.section}>
            <SectionLabel
              label={
                query.trim()
                  ? t('addBook.searchResults')
                  : t('addBook.suggestedResults')
              }
            />
            {results.length === 0 ? (
              <Card>
                <Text style={styles.emptyText}>{t('addBook.noResults')}</Text>
              </Card>
            ) : (
              results.map((result) => (
                <AddBookSearchResultCard
                  key={result.id}
                  result={result}
                  selected={selectedBook?.id === result.id}
                  onPress={() => handleSelectBook(result)}
                />
              ))
            )}
          </View>

          {selectedBook ? (
            <View style={styles.section}>
              <SectionLabel label={t('addBook.addForm')} />
              <Card style={styles.formCard}>
                <View style={styles.selectedSummary}>
                  <Text style={styles.selectedTitle}>{selectedBook.title}</Text>
                  <Text style={styles.selectedAuthor}>{selectedBook.author}</Text>
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>{t('addBook.readingStatus')}</Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.chipRow}
                  >
                    {ADD_BOOK_STATUS_OPTIONS.map((option) => (
                      <Chip
                        key={option}
                        label={t(`status.${option}`)}
                        active={status === option}
                        onPress={() => setStatus(option)}
                        style={styles.chip}
                      />
                    ))}
                  </ScrollView>
                </View>

                <TextField
                  label={t('addBook.currentPage')}
                  value={currentPage}
                  onChangeText={setCurrentPage}
                  placeholder={t('addBook.currentPagePlaceholder')}
                  keyboardType="number-pad"
                />

                <View style={styles.fieldGroup}>
                  <Text style={styles.fieldLabel}>{t('addBook.format')}</Text>
                  <View style={styles.formatGrid}>
                    {ADD_BOOK_FORMAT_OPTIONS.map((option) => (
                      <Chip
                        key={option}
                        label={t(`addBook.formats.${option}`)}
                        active={format === option}
                        onPress={() => setFormat(option)}
                        style={styles.formatChip}
                      />
                    ))}
                  </View>
                </View>
              </Card>

              {submitError ? (
                <Text style={styles.errorText}>{t('addBook.selectBookError')}</Text>
              ) : null}

              <Button
                label={t('addBook.addToLibrary')}
                onPress={handleAddToLibrary}
                fullWidth
                size="lg"
              />
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.section,
    gap: spacing.xxl,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.md,
  },
  backIcon: {
    fontSize: typography.size.xl,
    color: colors.primary,
  },
  backLabel: {
    fontSize: typography.size.md,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  pressed: {
    opacity: 0.88,
  },
  header: {
    gap: spacing.xs,
  },
  eyebrow: {
    fontSize: typography.size.xs,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.size.xxxl,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  section: {
    gap: spacing.md,
  },
  emptyText: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
  formCard: {
    gap: spacing.lg,
  },
  selectedSummary: {
    gap: spacing.xs,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  selectedTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  selectedAuthor: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  fieldGroup: {
    gap: spacing.sm,
  },
  fieldLabel: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    fontWeight: typography.weight.medium,
  },
  chipRow: {
    gap: spacing.sm,
    paddingRight: spacing.screen,
  },
  chip: {
    flexShrink: 0,
  },
  formatGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  formatChip: {
    flexShrink: 0,
  },
  errorText: {
    fontSize: typography.size.sm,
    color: colors.destructive,
    textAlign: 'center',
  },
});

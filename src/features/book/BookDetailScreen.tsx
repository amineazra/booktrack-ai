import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';
import { enUS, tr } from 'date-fns/locale';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { PageUpdateModal } from '@/components/books/PageUpdateModal';
import { ReadingTimerModal } from '@/components/timer/ReadingTimerModal';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  findLibraryBookById,
  getBookDetailStats,
} from '@/lib/mockBookDetailData';
import { MOCK_LIBRARY_BOOKS } from '@/lib/mockLibraryData';
import { colors, radius, sizes, spacing, typography } from '@/lib/theme';
import type { MainStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<MainStackParamList, 'BookDetail'>;

function formatDuration(
  minutes: number,
  t: (key: string, options?: Record<string, unknown>) => string,
) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0 && mins > 0) {
    return t('bookDetail.durationHoursMinutes', { hours, minutes: mins });
  }
  if (hours > 0) {
    return t('bookDetail.durationHours', { count: hours });
  }
  return t('bookDetail.durationMinutes', { count: mins });
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

export function BookDetailScreen({ navigation, route }: Props) {
  const { t, i18n } = useTranslation();
  const { bookId } = route.params;
  const book = findLibraryBookById(MOCK_LIBRARY_BOOKS, bookId);
  const stats = getBookDetailStats(bookId);
  const locale = i18n.language === 'tr' ? tr : enUS;
  const [currentPage, setCurrentPage] = useState(book?.currentPage ?? 0);
  const [pageUpdateVisible, setPageUpdateVisible] = useState(false);
  const [timerVisible, setTimerVisible] = useState(false);

  useEffect(() => {
    if (book) {
      setCurrentPage(book.currentPage);
    }
  }, [bookId, book?.currentPage]);

  if (!book) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.fallback}>
          <Text style={styles.fallbackText}>{t('bookDetail.notFound')}</Text>
          <Button
            label={t('bookDetail.back')}
            variant="secondary"
            onPress={() => navigation.goBack()}
          />
        </View>
      </SafeAreaView>
    );
  }

  const pagesRead = currentPage;
  const pagesRemaining = Math.max(0, book.pageCount - currentPage);
  const pct =
    book.pageCount > 0 ? Math.round((currentPage / book.pageCount) * 100) : 0;
  const initials = book.title
    .split(' ')
    .slice(0, 3)
    .map((word) => word[0])
    .join('');
  const coverDimensions = sizes.bookCover.lg;

  const handlePlaceholder = () => {
    // Static UI placeholder — action will be wired later.
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text style={styles.backIcon}>{t('bookDetail.backIcon')}</Text>
          <Text style={styles.backLabel}>{t('bookDetail.back')}</Text>
        </Pressable>

        <View style={styles.hero}>
          <View
            style={[
              styles.cover,
              {
                width: coverDimensions.width,
                height: coverDimensions.height,
                backgroundColor: book.coverColor,
              },
            ]}
          >
            <View style={[styles.spine, { backgroundColor: book.spineColor }]} />
            <View style={styles.coverLabelWrap}>
              <Text style={[styles.coverInitials, { color: book.spineColor }]}>
                {initials}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>{book.author}</Text>
          {book.status ? (
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{t(`status.${book.status}`)}</Text>
            </View>
          ) : null}
        </View>

        <Card style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>{t('bookDetail.progress')}</Text>
            <Text style={styles.progressPercent}>
              {t('common.percent', { value: pct })}
            </Text>
          </View>
          <Text style={styles.pageCount}>
            {t('common.pageProgress', {
              current: currentPage,
              total: book.pageCount,
            })}
          </Text>
          <ProgressBar value={currentPage} max={book.pageCount} height={6} />
          <View style={styles.progressStats}>
            <StatItem
              label={t('bookDetail.pagesRead')}
              value={t('bookDetail.pagesValue', { count: pagesRead })}
            />
            <StatItem
              label={t('bookDetail.pagesRemaining')}
              value={t('bookDetail.pagesValue', { count: pagesRemaining })}
            />
          </View>
        </Card>

        <Card style={styles.readingCard}>
          <StatItem
            label={t('bookDetail.totalReadingTime')}
            value={formatDuration(stats.totalReadingMinutes, t)}
          />
          <View style={styles.divider} />
          <StatItem
            label={t('bookDetail.avgPagesPerHour')}
            value={t('bookDetail.avgPagesPerHourValue', {
              count: stats.avgPagesPerHour,
            })}
          />
        </Card>

        <View style={styles.section}>
          <SectionLabel label={t('bookDetail.actions')} />
          <View style={styles.actions}>
            <Button
              label={t('bookDetail.startSession')}
              onPress={() => setTimerVisible(true)}
              fullWidth
              size="lg"
            />
            <Button
              label={t('bookDetail.updatePage')}
              onPress={() => setPageUpdateVisible(true)}
              variant="secondary"
              fullWidth
            />
            <Button
              label={t('bookDetail.addManualSession')}
              onPress={handlePlaceholder}
              variant="secondary"
              fullWidth
            />
            <Button
              label={t('bookDetail.changeStatus')}
              onPress={handlePlaceholder}
              variant="ghost"
              fullWidth
            />
            <View style={styles.actionRow}>
              <Button
                label={t('bookDetail.markFinished')}
                onPress={handlePlaceholder}
                variant="secondary"
                style={styles.halfButton}
              />
              <Button
                label={t('bookDetail.markDnf')}
                onPress={handlePlaceholder}
                variant="secondary"
                style={styles.halfButton}
              />
            </View>
            <Button
              label={t('bookDetail.removeFromLibrary')}
              onPress={handlePlaceholder}
              variant="ghost"
              fullWidth
              style={styles.removeButton}
            />
          </View>
        </View>

        <View style={styles.section}>
          <SectionLabel label={t('bookDetail.sessionHistory')} />
          {stats.sessions.length === 0 ? (
            <Card>
              <Text style={styles.emptySessions}>{t('bookDetail.noSessions')}</Text>
            </Card>
          ) : (
            stats.sessions.map((session) => (
              <Card key={session.id} style={styles.sessionCard}>
                <Text style={styles.sessionDate}>
                  {format(parseISO(session.date), 'd MMMM yyyy', { locale })}
                </Text>
                <View style={styles.sessionMeta}>
                  <Text style={styles.sessionMetaText}>
                    {t('bookDetail.sessionPages', { count: session.pagesRead })}
                  </Text>
                  <Text style={styles.sessionMetaDot}>{t('bookDetail.sessionDivider')}</Text>
                  <Text style={styles.sessionMetaText}>
                    {formatDuration(session.minutes, t)}
                  </Text>
                </View>
              </Card>
            ))
          )}
        </View>
      </ScrollView>

      <PageUpdateModal
        visible={pageUpdateVisible}
        currentPage={currentPage}
        totalPages={book.pageCount}
        onClose={() => setPageUpdateVisible(false)}
        onSave={setCurrentPage}
      />

      <ReadingTimerModal
        visible={timerVisible}
        bookTitle={book.title}
        initialStartPage={currentPage}
        totalPages={book.pageCount}
        onClose={() => setTimerVisible(false)}
        onSave={(payload) => setCurrentPage(payload.endPage)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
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
  hero: {
    alignItems: 'center',
    gap: spacing.md,
  },
  cover: {
    borderRadius: radius.md,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: spacing.sm,
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
  },
  coverLabelWrap: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  coverInitials: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.medium,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.semibold,
    color: colors.text,
    textAlign: 'center',
  },
  author: {
    fontSize: typography.size.md,
    color: colors.textMuted,
    textAlign: 'center',
  },
  statusBadge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  statusText: {
    fontSize: typography.size.sm,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  progressCard: {
    gap: spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  progressPercent: {
    fontSize: typography.size.sm,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  pageCount: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  progressStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  statItem: {
    flex: 1,
    gap: spacing.xs,
  },
  statLabel: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  statValue: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  readingCard: {
    gap: spacing.lg,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  section: {
    gap: spacing.md,
  },
  actions: {
    gap: spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfButton: {
    flex: 1,
  },
  removeButton: {
    borderColor: colors.destructive,
  },
  sessionCard: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  sessionDate: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  sessionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sessionMetaText: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  sessionMetaDot: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  emptySessions: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.screen,
    gap: spacing.lg,
  },
  fallbackText: {
    fontSize: typography.size.md,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { enUS, tr } from 'date-fns/locale';
import { BookCard } from '@/components/books/BookCard';
import { StatCard } from '@/components/stats/StatCard';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ReadingSessionCard } from '@/components/timer/ReadingSessionCard';
import {
  MOCK_ACTIVE_SESSION_BOOK,
  MOCK_CURRENTLY_READING,
  MOCK_HOME_STATS,
  MOCK_USER,
} from '@/lib/mockHomeData';
import { colors, spacing, typography } from '@/lib/theme';
import type { MainStackParamList } from '@/navigation/types';

function StatIcon({ glyph }: { glyph: string }) {
  return (
    <View style={styles.statIcon}>
      <Text style={styles.statIconText}>{glyph}</Text>
    </View>
  );
}

export function HomeScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<MainStackParamList>>();
  const locale = i18n.language === 'tr' ? tr : enUS;
  const dateLabel = format(new Date(), 'EEEE, d MMMM', { locale }).toUpperCase();
  const [todayStats, setTodayStats] = useState(MOCK_HOME_STATS);
  const [activeCurrentPage, setActiveCurrentPage] = useState(
    MOCK_ACTIVE_SESSION_BOOK.currentPage,
  );

  const handleSessionSaved = (payload: {
    elapsedSeconds: number;
    startPage: number;
    endPage: number;
  }) => {
    const pagesRead = Math.max(0, payload.endPage - payload.startPage);
    const minutesRead = Math.max(1, Math.ceil(payload.elapsedSeconds / 60));

    setTodayStats((prev) => ({
      ...prev,
      pagesRead: prev.pagesRead + pagesRead,
      minutesRead: prev.minutesRead + minutesRead,
    }));
    setActiveCurrentPage(payload.endPage);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.dateLabel}>{dateLabel}</Text>
          <Text style={styles.greeting}>
            {t('home.greeting', { name: MOCK_USER.name })}
          </Text>
        </View>

        <ReadingSessionCard
          bookTitle={MOCK_ACTIVE_SESSION_BOOK.title}
          currentPage={activeCurrentPage}
          totalPages={MOCK_ACTIVE_SESSION_BOOK.pageCount}
          onSessionSaved={handleSessionSaved}
        />

        <View style={styles.section}>
          <SectionLabel label={t('home.today')} />
          <View style={styles.statsRow}>
            <StatCard
              label={t('home.pagesRead')}
              value={String(todayStats.pagesRead)}
              icon={<StatIcon glyph={t('home.pagesReadIcon')} />}
              compact
            />
            <StatCard
              label={t('home.minutesRead')}
              value={String(todayStats.minutesRead)}
              icon={<StatIcon glyph={t('home.minutesReadIcon')} />}
              compact
            />
          </View>
        </View>

        <Card style={styles.streakCard}>
          <View style={styles.streakRow}>
            <View style={styles.streakIconWrap}>
              <Text style={styles.streakIcon}>{t('home.streakIcon')}</Text>
            </View>
            <View style={styles.streakText}>
              <Text style={styles.streakValue}>
                {t('home.streakCount', { count: MOCK_HOME_STATS.streakDays })}
              </Text>
              <Text style={styles.streakHint}>{t('home.streakHint')}</Text>
            </View>
          </View>
        </Card>

        <View style={styles.section}>
          <SectionLabel label={t('home.currentlyReading')} />
          {MOCK_CURRENTLY_READING.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              coverSize="sm"
              compact
              metaVariant="pageProgress"
              onPress={() => navigation.navigate('BookDetail', { bookId: book.id })}
            />
          ))}
        </View>
      </ScrollView>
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
    paddingTop: spacing.xxl,
    paddingBottom: spacing.section,
    gap: spacing.xxl,
  },
  header: {
    gap: spacing.xs,
  },
  dateLabel: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
    fontWeight: typography.weight.medium,
    letterSpacing: typography.letterSpacing.wide,
  },
  greeting: {
    fontSize: typography.size.xxl,
    color: colors.text,
    fontWeight: typography.weight.medium,
  },
  section: {
    gap: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIconText: {
    fontSize: typography.size.md,
    color: colors.textMuted,
  },
  streakCard: {
    padding: spacing.lg,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  streakIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakIcon: {
    fontSize: typography.size.lg,
  },
  streakText: {
    flex: 1,
    gap: spacing.xs,
  },
  streakValue: {
    fontSize: typography.size.xl,
    color: colors.text,
    fontWeight: typography.weight.medium,
  },
  streakHint: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
});

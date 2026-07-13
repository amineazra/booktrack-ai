import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { StatCard } from '@/components/stats/StatCard';
import { WeeklyBarChart } from '@/components/stats/WeeklyBarChart';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  getPeakPoint,
  MOCK_MONTHLY_CHART,
  MOCK_STATS_SUMMARY,
  MOCK_WEEKLY_CHART,
} from '@/lib/mockStatsData';
import { colors, spacing, typography } from '@/lib/theme';

type PeriodKey = 'week' | 'month';

function formatReadingTime(
  minutes: number,
  t: (key: string, options?: Record<string, unknown>) => string,
) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0 && mins > 0) {
    return t('stats.durationHoursMinutes', { hours, minutes: mins });
  }
  if (hours > 0) {
    return t('stats.durationHours', { count: hours });
  }
  return t('stats.durationMinutes', { count: mins });
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statRowLabel}>{label}</Text>
      <Text style={styles.statRowValue}>{value}</Text>
    </View>
  );
}

export function StatsScreen() {
  const { t, i18n } = useTranslation();
  const [period, setPeriod] = useState<PeriodKey>('week');

  const numberLocale = i18n.language === 'tr' ? 'tr-TR' : 'en-US';
  const formatNumber = (value: number) => value.toLocaleString(numberLocale);

  const chartData = period === 'week' ? MOCK_WEEKLY_CHART : MOCK_MONTHLY_CHART;
  const peakPoint = useMemo(() => getPeakPoint(chartData), [chartData]);

  const periodPages =
    period === 'week' ? MOCK_STATS_SUMMARY.weekPages : MOCK_STATS_SUMMARY.monthPages;
  const periodMinutes =
    period === 'week' ? MOCK_STATS_SUMMARY.weekMinutes : MOCK_STATS_SUMMARY.monthMinutes;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{t('stats.eyebrow')}</Text>
          <Text style={styles.title}>{t('stats.title')}</Text>
        </View>

        <View style={styles.section}>
          <SectionLabel label={t('stats.summary')} />
          <View style={styles.summaryRow}>
            <StatCard
              centered
              label={t('stats.booksFinished')}
              value={formatNumber(MOCK_STATS_SUMMARY.booksFinished)}
            />
            <StatCard
              centered
              label={t('stats.totalPages')}
              value={formatNumber(MOCK_STATS_SUMMARY.totalPages)}
            />
            <StatCard
              centered
              label={t('stats.totalReadingTime')}
              value={t('stats.hoursShort', { count: MOCK_STATS_SUMMARY.totalHours })}
            />
          </View>
        </View>

        <Card style={styles.streakCard}>
          <View style={styles.streakRow}>
            <View style={styles.streakIconWrap}>
              <Text style={styles.streakIcon}>{t('stats.streakIcon')}</Text>
            </View>
            <View style={styles.streakText}>
              <Text style={styles.streakValue}>
                {t('stats.currentStreak', { count: MOCK_STATS_SUMMARY.currentStreakDays })}
              </Text>
              <Text style={styles.streakHint}>{t('stats.streakHint')}</Text>
            </View>
          </View>
        </Card>

        <View style={styles.section}>
          <SectionLabel label={t('stats.periodOverview')} />
          <View style={styles.chipRow}>
            <Chip
              label={t('stats.thisWeek')}
              active={period === 'week'}
              onPress={() => setPeriod('week')}
            />
            <Chip
              label={t('stats.thisMonth')}
              active={period === 'month'}
              onPress={() => setPeriod('month')}
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard
              compact
              label={t('stats.periodPages')}
              value={formatNumber(periodPages)}
            />
            <StatCard
              compact
              label={t('stats.periodReadingTime')}
              value={formatReadingTime(periodMinutes, t)}
            />
          </View>
        </View>

        <View style={styles.section}>
          <SectionLabel
            label={
              period === 'week' ? t('stats.weeklyChartTitle') : t('stats.monthlyChartTitle')
            }
          />
          <Card>
            <WeeklyBarChart
              data={chartData}
              peakDayKey={peakPoint.dayKey}
              peakMinutes={peakPoint.minutes}
            />
          </Card>
        </View>

        <View style={styles.section}>
          <SectionLabel label={t('stats.details')} />
          <Card style={styles.detailsCard}>
            <StatRow
              label={t('stats.avgPace')}
              value={t('stats.avgPaceValue', {
                count: MOCK_STATS_SUMMARY.avgPacePagesPerHour,
              })}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.longestStreak')}
              value={t('stats.streakDays', { count: MOCK_STATS_SUMMARY.longestStreakDays })}
            />
            <View style={styles.divider} />
            <View style={styles.goalBlock}>
              <View style={styles.goalHeader}>
                <Text style={styles.statRowLabel}>{t('stats.booksThisYear')}</Text>
                <Text style={styles.statRowValue}>
                  {t('stats.booksProgress', {
                    current: MOCK_STATS_SUMMARY.booksThisYear,
                    goal: MOCK_STATS_SUMMARY.yearlyGoal,
                  })}
                </Text>
              </View>
              <ProgressBar
                value={MOCK_STATS_SUMMARY.booksThisYear}
                max={MOCK_STATS_SUMMARY.yearlyGoal}
                height={6}
              />
            </View>
            <View style={styles.divider} />
            <View style={styles.genreRow}>
              <Text style={styles.statRowLabel}>{t('stats.favoriteGenre')}</Text>
              <Chip label={t(MOCK_STATS_SUMMARY.favoriteGenreKey)} />
            </View>
          </Card>
        </View>

        <Card variant="accent" style={styles.motivationCard}>
          <Text style={styles.motivationEyebrow}>{t('stats.motivationEyebrow')}</Text>
          <Text style={styles.motivationTitle}>{t('stats.motivationTitle')}</Text>
          <Text style={styles.motivationBody}>{t('stats.motivationBody')}</Text>
        </Card>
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
    paddingBottom: spacing.section,
    gap: spacing.xxl,
  },
  header: {
    paddingTop: spacing.lg,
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
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  streakCard: {
    borderColor: colors.primaryBorder,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  streakIconWrap: {
    width: 48,
    height: 48,
    borderRadius: spacing.md,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakIcon: {
    fontSize: typography.size.xl,
  },
  streakText: {
    flex: 1,
    gap: spacing.xs,
  },
  streakValue: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  streakHint: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  detailsCard: {
    gap: spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  statRowLabel: {
    flex: 1,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  statRowValue: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    color: colors.text,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  goalBlock: {
    gap: spacing.sm,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  genreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  motivationCard: {
    gap: spacing.sm,
  },
  motivationEyebrow: {
    fontSize: typography.size.xs,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },
  motivationTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  motivationBody: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
});

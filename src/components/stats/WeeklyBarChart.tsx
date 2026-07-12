import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, radius, spacing, typography } from '@/lib/theme';
import type { WeeklyChartPoint } from '@/lib/mockStatsData';

interface WeeklyBarChartProps {
  data: WeeklyChartPoint[];
  peakDayKey: WeeklyChartPoint['dayKey'];
  peakMinutes: number;
}

export function WeeklyBarChart({ data, peakDayKey, peakMinutes }: WeeklyBarChartProps) {
  const { t } = useTranslation();
  const maxMinutes = Math.max(...data.map((item) => item.minutes), 1);

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {data.map((item) => {
          const height = Math.max(8, Math.round((item.minutes / maxMinutes) * 120));
          const isPeak = item.dayKey === peakDayKey;

          return (
            <View key={item.dayKey} style={styles.barColumn}>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      height,
                      backgroundColor: isPeak ? colors.chartBarActive : colors.chartBar,
                    },
                  ]}
                />
              </View>
              <Text style={styles.dayLabel}>{t(`stats.weekdays.${item.dayKey}`)}</Text>
              <Text style={styles.minuteLabel}>
                {t('stats.minutesShort', { count: item.minutes })}
              </Text>
            </View>
          );
        })}
      </View>
      <Text style={styles.peakLabel}>
        {t('stats.peakDay', {
          day: t(`stats.weekdays.${peakDayKey}`),
          minutes: peakMinutes,
        })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 160,
    gap: spacing.sm,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  barTrack: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    backgroundColor: colors.muted,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: radius.sm,
  },
  dayLabel: {
    fontSize: typography.size.xs,
    color: colors.textMuted,
  },
  minuteLabel: {
    fontSize: typography.size.xs,
    color: colors.textMuted,
  },
  peakLabel: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
});

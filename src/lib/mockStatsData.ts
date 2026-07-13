export type ChartDayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface WeeklyChartPoint {
  dayKey: ChartDayKey;
  minutes: number;
}

export const MOCK_STATS_SUMMARY = {
  booksFinished: 24,
  totalPages: 7841,
  totalHours: 196,
  currentStreakDays: 14,
  longestStreakDays: 21,
  weekPages: 312,
  weekMinutes: 448,
  monthPages: 1240,
  monthMinutes: 1820,
  avgPacePagesPerHour: 38,
  booksThisYear: 8,
  yearlyGoal: 24,
  favoriteGenreKey: 'stats.favoriteGenreValue',
};

export const MOCK_WEEKLY_CHART: WeeklyChartPoint[] = [
  { dayKey: 'mon', minutes: 45 },
  { dayKey: 'tue', minutes: 72 },
  { dayKey: 'wed', minutes: 28 },
  { dayKey: 'thu', minutes: 90 },
  { dayKey: 'fri', minutes: 55 },
  { dayKey: 'sat', minutes: 120 },
  { dayKey: 'sun', minutes: 38 },
];

export const MOCK_MONTHLY_CHART: WeeklyChartPoint[] = [
  { dayKey: 'mon', minutes: 60 },
  { dayKey: 'tue', minutes: 48 },
  { dayKey: 'wed', minutes: 82 },
  { dayKey: 'thu', minutes: 65 },
  { dayKey: 'fri', minutes: 74 },
  { dayKey: 'sat', minutes: 95 },
  { dayKey: 'sun', minutes: 52 },
];

export function getPeakPoint(data: WeeklyChartPoint[]) {
  return data.reduce((peak, item) => (item.minutes > peak.minutes ? item : peak), data[0]);
}

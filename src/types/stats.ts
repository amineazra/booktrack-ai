export interface ReadingStats {
  totalBooksRead: number;
  totalPagesRead: number;
  totalReadingMinutes: number;
  currentStreakDays: number;
  longestStreakDays: number;
}

export interface DailyReadingSummary {
  date: string;
  minutesRead: number;
  pagesRead: number;
}

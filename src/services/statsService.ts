import { supabase } from '../lib/supabase';
import type { DailyReadingSummary, ReadingStats } from '../types/stats';

export async function getReadingStats(): Promise<ReadingStats> {
  const { data, error } = await supabase.rpc('get_reading_stats');

  if (error) {
    throw error;
  }

  return data as ReadingStats;
}

export async function getDailySummaries(
  days = 30,
): Promise<DailyReadingSummary[]> {
  const { data, error } = await supabase.rpc('get_daily_reading_summaries', {
    days,
  });

  if (error) {
    throw error;
  }

  return (data ?? []) as DailyReadingSummary[];
}

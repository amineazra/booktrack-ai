import { supabase } from '../lib/supabase';

export interface ReadingSession {
  id: string;
  bookId: string;
  startedAt: string;
  endedAt?: string;
  pagesRead: number;
  durationMinutes: number;
}

export async function startReadingSession(bookId: string): Promise<ReadingSession> {
  const { data, error } = await supabase
    .from('reading_sessions')
    .insert({ book_id: bookId, started_at: new Date().toISOString() })
    .select('*')
    .single();

  if (error) {
    throw error;
  }

  return data as ReadingSession;
}

export async function endReadingSession(
  sessionId: string,
  pagesRead: number,
): Promise<void> {
  const endedAt = new Date();
  const { error } = await supabase
    .from('reading_sessions')
    .update({
      ended_at: endedAt.toISOString(),
      pages_read: pagesRead,
    })
    .eq('id', sessionId);

  if (error) {
    throw error;
  }
}

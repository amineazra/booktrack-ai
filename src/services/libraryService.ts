import { supabase } from '../lib/supabase';
import type { BookStatus, LibraryBook } from '../types/books';

export async function getLibraryBooks(): Promise<LibraryBook[]> {
  const { data, error } = await supabase.from('library_books').select('*');

  if (error) {
    throw error;
  }

  return (data ?? []) as LibraryBook[];
}

export async function updateBookStatus(
  bookId: string,
  status: BookStatus,
): Promise<void> {
  const { error } = await supabase
    .from('library_books')
    .update({ status })
    .eq('id', bookId);

  if (error) {
    throw error;
  }
}

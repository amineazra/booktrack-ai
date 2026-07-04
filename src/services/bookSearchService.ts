import type { Book } from '../types/books';

export async function searchBooks(query: string): Promise<Book[]> {
  if (!query.trim()) {
    return [];
  }

  // TODO: Supabase edge function veya harici API entegrasyonu
  return [];
}

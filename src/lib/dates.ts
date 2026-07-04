import { format, formatDistanceToNow, parseISO } from 'date-fns';

export function formatDate(date: string | Date, pattern = 'dd MMM yyyy'): string {
  const value = typeof date === 'string' ? parseISO(date) : date;
  return format(value, pattern);
}

export function formatRelativeDate(date: string | Date): string {
  const value = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(value, { addSuffix: true });
}

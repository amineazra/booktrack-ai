import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors, radius, sizes, spacing, typography } from '@/lib/theme';
import type { BookListItem, BookStatus } from '@/types/books';

type CoverSize = 'sm' | 'md';

interface BookCoverProps {
  title: string;
  coverColor: string;
  spineColor: string;
  size?: CoverSize;
}

function BookCover({ title, coverColor, spineColor, size = 'md' }: BookCoverProps) {
  const dimensions = sizes.bookCover[size];
  const initials = title
    .split(' ')
    .slice(0, 3)
    .map((word) => word[0])
    .join('');

  return (
    <View
      style={[
        styles.cover,
        { width: dimensions.width, height: dimensions.height, backgroundColor: coverColor },
      ]}
    >
      <View style={[styles.spine, { backgroundColor: spineColor }]} />
      <View style={styles.coverLabelWrap}>
        <Text style={[styles.coverLabel, { color: spineColor }]}>{initials}</Text>
      </View>
    </View>
  );
}

interface BookCardProps {
  book: BookListItem;
  coverSize?: CoverSize;
  onPress?: () => void;
  showStatus?: boolean;
  compact?: boolean;
  metaVariant?: 'default' | 'pageProgress';
}

const STATUS_KEY: Record<BookStatus, string> = {
  reading: 'library.statusReading',
  toread: 'library.statusToRead',
  finished: 'library.statusFinished',
  want_to_read: 'library.statusToRead',
  paused: 'library.statusReading',
};

export function BookCard({
  book,
  coverSize = 'md',
  onPress,
  showStatus = false,
  compact = false,
  metaVariant = 'default',
}: BookCardProps) {
  const { t } = useTranslation();
  const pct =
    book.pageCount > 0 ? Math.round((book.currentPage / book.pageCount) * 100) : 0;

  const metaContent =
    metaVariant === 'pageProgress' ? (
      <Text style={styles.meta}>
        {t('common.pageProgress', {
          current: book.currentPage,
          total: book.pageCount,
        })}
      </Text>
    ) : (
      <View style={styles.metaRow}>
        <Text style={styles.meta}>{t('common.percent', { value: pct })}</Text>
        <Text style={styles.meta}>
          {t('common.pagesCount', { count: book.pageCount })}
        </Text>
      </View>
    );

  const content = (
    <View style={styles.row}>
      <BookCover
        title={book.title}
        coverColor={book.coverColor}
        spineColor={book.spineColor}
        size={coverSize}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>
            {book.title}
          </Text>
          {showStatus && book.status ? (
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{t(STATUS_KEY[book.status])}</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        <ProgressBar value={book.currentPage} max={book.pageCount} />
        {metaContent}
      </View>
    </View>
  );

  const cardStyle = [styles.card, compact && styles.compactCard];
  const cardPadding = compact ? styles.compactPadding : undefined;

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
        <Card padded={!compact} style={[cardStyle, compact && styles.compactPadding]}>
          {content}
        </Card>
      </Pressable>
    );
  }

  return (
    <Card padded={!compact} style={[cardStyle, compact && styles.compactPadding]}>
      {content}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  compactCard: {
    marginBottom: spacing.sm,
  },
  compactPadding: {
    padding: spacing.md,
  },
  pressed: {
    opacity: 0.92,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  cover: {
    borderRadius: radius.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  coverLabelWrap: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.sm,
  },
  coverLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
  content: {
    flex: 1,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.primaryMuted,
  },
  statusText: {
    fontSize: typography.size.xs,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  author: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  meta: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
});

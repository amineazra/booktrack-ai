import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { colors, radius, spacing, typography } from '@/lib/theme';
import type { BookSearchResult } from '@/types/books';

interface AddBookSearchResultCardProps {
  result: BookSearchResult;
  selected?: boolean;
  onPress: () => void;
}

export function AddBookSearchResultCard({
  result,
  selected = false,
  onPress,
}: AddBookSearchResultCardProps) {
  const { t } = useTranslation();

  const initials = result.title
    .split(' ')
    .slice(0, 3)
    .map((word) => word[0])
    .join('');

  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      <Card
        variant={selected ? 'accent' : 'default'}
        style={[styles.card, selected && styles.selectedCard]}
      >
        <View style={styles.row}>
          <View
            style={[styles.cover, { backgroundColor: result.coverColor }]}
          >
            <View style={[styles.spine, { backgroundColor: result.spineColor }]} />
            <View style={styles.coverLabelWrap}>
              <Text style={[styles.coverInitials, { color: result.spineColor }]}>
                {initials}
              </Text>
            </View>
          </View>

          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={2}>
              {result.title}
            </Text>
            <Text style={styles.author} numberOfLines={1}>
              {result.author}
            </Text>
            <View style={styles.metaRow}>
              <Text style={styles.meta}>{result.year}</Text>
              <Text style={styles.metaDot}>{t('addBook.resultMetaDivider')}</Text>
              <Text style={styles.meta}>
                {t('common.pagesCount', { count: result.pageCount })}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm,
  },
  selectedCard: {
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.92,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  cover: {
    width: 56,
    height: 80,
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
  coverInitials: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.medium,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  author: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  meta: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  metaDot: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
});

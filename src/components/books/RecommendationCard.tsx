import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { colors, radius, spacing, typography } from '@/lib/theme';
import type { RecommendationItem } from '@/types/books';

interface RecommendationCardProps {
  recommendation: RecommendationItem;
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const { t } = useTranslation();

  const initials = recommendation.title
    .split(' ')
    .slice(0, 3)
    .map((word) => word[0])
    .join('');

  return (
    <Card variant="accent" padded style={styles.card}>
      <View style={styles.topRow}>
        <View
          style={[
            styles.cover,
            { backgroundColor: recommendation.coverColor },
          ]}
        >
          <View
            style={[styles.spine, { backgroundColor: recommendation.spineColor }]}
          />
          <View style={styles.coverLabelWrap}>
            <Text style={[styles.coverTitle, { color: recommendation.spineColor }]}>
              {initials}
            </Text>
          </View>
        </View>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {recommendation.title}
          </Text>
          <Text style={styles.author} numberOfLines={1}>
            {recommendation.author}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.ratingRow}>
              <Text style={styles.ratingStar}>{t('common.ratingStar')}</Text>
              <Text style={styles.rating}>{recommendation.rating}</Text>
            </View>
            <Text style={styles.meta}>
              {t('common.pagesCount', { count: recommendation.pageCount })}
            </Text>
            <Text style={styles.meta}>{recommendation.year}</Text>
          </View>
        </View>
      </View>

      <View style={styles.whyBox}>
        <Text style={styles.whyLabel}>{t('discover.whyRecommended')}</Text>
        <Text style={styles.whyText}>{recommendation.reason}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  cover: {
    width: 80,
    height: 112,
    borderRadius: radius.md,
    overflow: 'hidden',
    position: 'relative',
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
  },
  coverLabelWrap: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.sm,
  },
  coverTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  author: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ratingStar: {
    fontSize: typography.size.sm,
    color: colors.primary,
  },
  rating: {
    fontSize: typography.size.sm,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  meta: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  whyBox: {
    backgroundColor: colors.primaryMuted,
    borderLeftWidth: 2,
    borderLeftColor: colors.primaryBorder,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  whyLabel: {
    fontSize: typography.size.xs,
    color: colors.primary,
    fontWeight: typography.weight.medium,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  whyText: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
  },
});

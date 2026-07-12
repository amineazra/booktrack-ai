import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, radius, spacing, typography } from '@/lib/theme';

interface StatCardProps {
  label: string;
  value: string;
  icon?: ReactNode;
  compact?: boolean;
  centered?: boolean;
}

export function StatCard({
  label,
  value,
  icon,
  compact = false,
  centered = false,
}: StatCardProps) {
  return (
    <Card padded style={[compact ? styles.compact : styles.default, centered && styles.centered]}>
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <Text style={[styles.value, compact && styles.valueCompact, centered && styles.centeredText]}>
        {value}
      </Text>
      <Text style={[styles.label, centered && styles.centeredText]}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  default: {
    flex: 1,
    minWidth: '30%',
  },
  compact: {
    flex: 1,
    minWidth: '46%',
  },
  centered: {
    alignItems: 'center',
  },
  centeredText: {
    textAlign: 'center',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: radius.md,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  value: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.medium,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  valueCompact: {
    fontSize: typography.size.lg,
  },
  label: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
});

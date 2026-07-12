import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ReadingTimerModal } from '@/components/timer/ReadingTimerModal';
import type { ReadingTimerSavePayload } from '@/lib/readingTimer';
import { colors, spacing, typography } from '@/lib/theme';

interface ReadingSessionCardProps {
  bookTitle: string;
  currentPage: number;
  totalPages: number;
  onSessionSaved?: (payload: ReadingTimerSavePayload) => void;
}

export function ReadingSessionCard({
  bookTitle,
  currentPage,
  totalPages,
  onSessionSaved,
}: ReadingSessionCardProps) {
  const { t } = useTranslation();
  const [timerVisible, setTimerVisible] = useState(false);

  const handleSave = (payload: ReadingTimerSavePayload) => {
    onSessionSaved?.(payload);
  };

  return (
    <>
      <Card variant="accent" padded={false} style={styles.card}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <SectionLabel label={t('home.readingSession')} />
            <Text style={styles.bookTitle} numberOfLines={1}>
              {bookTitle}
            </Text>
          </View>
        </View>

        <Text style={styles.hint}>{t('readingTimer.cardHint')}</Text>

        <Button
          label={t('home.startReading')}
          onPress={() => setTimerVisible(true)}
          fullWidth
          prefix={<Text style={styles.playIcon}>{t('home.startReadingIcon')}</Text>}
        />
      </Card>

      <ReadingTimerModal
        visible={timerVisible}
        bookTitle={bookTitle}
        initialStartPage={currentPage}
        totalPages={totalPages}
        onClose={() => setTimerVisible(false)}
        onSave={handleSave}
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.xl,
    gap: spacing.lg,
    borderColor: colors.primaryBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  bookTitle: {
    fontSize: typography.size.md,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  hint: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  playIcon: {
    fontSize: typography.size.sm,
    color: colors.onPrimary,
  },
});

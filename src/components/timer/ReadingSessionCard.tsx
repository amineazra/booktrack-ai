import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { colors, radius, spacing, typography } from '@/lib/theme';

interface ReadingSessionCardProps {
  bookTitle: string;
}

function formatElapsed(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ReadingSessionCard({ bookTitle }: ReadingSessionCardProps) {
  const { t } = useTranslation();
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [running]);

  const handleStop = () => {
    setRunning(false);
    setElapsed(0);
  };

  return (
    <Card variant="accent" padded={false} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <SectionLabel label={t('home.readingSession')} />
          <Text style={styles.bookTitle} numberOfLines={1}>
            {bookTitle}
          </Text>
        </View>
        {running ? <View style={styles.liveDot} /> : null}
      </View>

      <Text style={[styles.timer, running && styles.timerActive]}>
        {formatElapsed(elapsed)}
      </Text>

      <View style={styles.actions}>
        {running ? (
          <Pressable
            onPress={() => setRunning(false)}
            style={({ pressed }) => [
              styles.pauseButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.pauseIcon}>{t('home.pauseIcon')}</Text>
            <Text style={styles.pauseLabel}>{t('home.pause')}</Text>
          </Pressable>
        ) : (
          <Button
            label={t('home.startReading')}
            onPress={() => setRunning(true)}
            fullWidth
            style={styles.startButton}
            prefix={<Text style={styles.playIcon}>{t('home.startReadingIcon')}</Text>}
          />
        )}

        {elapsed > 0 ? (
          <Pressable
            onPress={handleStop}
            style={({ pressed }) => [
              styles.stopButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.stopIcon}>{t('home.stopIcon')}</Text>
          </Pressable>
        ) : null}
      </View>
    </Card>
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
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: spacing.sm,
  },
  timer: {
    fontSize: typography.size.display,
    color: colors.text,
    textAlign: 'center',
    fontWeight: typography.weight.medium,
    letterSpacing: 1,
  },
  timerActive: {
    color: colors.primary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  startButton: {
    flex: 1,
  },
  playIcon: {
    fontSize: typography.size.sm,
    color: colors.onPrimary,
  },
  pauseButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    minHeight: 48,
  },
  pauseIcon: {
    fontSize: typography.size.sm,
    color: colors.primary,
  },
  pauseLabel: {
    fontSize: typography.size.md,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  stopButton: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopIcon: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  pressed: {
    opacity: 0.88,
  },
});

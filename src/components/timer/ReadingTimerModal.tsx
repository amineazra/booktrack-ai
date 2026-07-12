import { useEffect, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { formatElapsedTime, type ReadingTimerSavePayload } from '@/lib/readingTimer';
import { colors, radius, spacing, typography } from '@/lib/theme';

type TimerStatus = 'idle' | 'running' | 'paused';

type TimerErrorKey =
  | 'startPageRequired'
  | 'endPageRequired'
  | 'endBeforeStart';

interface ReadingTimerModalProps {
  visible: boolean;
  bookTitle: string;
  initialStartPage: number;
  totalPages: number;
  onClose: () => void;
  onSave?: (payload: ReadingTimerSavePayload) => void;
}

function parsePageValue(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return null;
  }
  const parsed = Number(trimmed);
  if (Number.isNaN(parsed)) {
    return null;
  }
  return parsed;
}

export function ReadingTimerModal({
  visible,
  bookTitle,
  initialStartPage,
  totalPages,
  onClose,
  onSave,
}: ReadingTimerModalProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [startPageInput, setStartPageInput] = useState('');
  const [endPageInput, setEndPageInput] = useState('');
  const [errorKey, setErrorKey] = useState<TimerErrorKey | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (status === 'running') {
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
  }, [status]);

  useEffect(() => {
    if (visible) {
      setStatus('idle');
      setElapsed(0);
      setStartPageInput(String(initialStartPage));
      setEndPageInput(String(initialStartPage));
      setErrorKey(null);
    }
  }, [visible, initialStartPage]);

  const handleClose = () => {
    setStatus('idle');
    setErrorKey(null);
    onClose();
  };

  const handleStart = () => {
    setStatus('running');
  };

  const handlePause = () => {
    setStatus('paused');
  };

  const handleResume = () => {
    setStatus('running');
  };

  const handleFinishAndSave = () => {
    const startPage = parsePageValue(startPageInput);
    const endPage = parsePageValue(endPageInput);

    if (startPage === null) {
      setErrorKey('startPageRequired');
      return;
    }

    if (endPage === null) {
      setErrorKey('endPageRequired');
      return;
    }

    if (endPage < startPage) {
      setErrorKey('endBeforeStart');
      return;
    }

    onSave?.({
      elapsedSeconds: elapsed,
      startPage,
      endPage,
    });
    handleClose();
  };

  const clearError = () => {
    if (errorKey) {
      setErrorKey(null);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <Pressable style={styles.overlay} onPress={handleClose}>
        <View style={styles.dialog}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.title}>{t('readingTimer.title')}</Text>

            <View style={styles.bookRow}>
              <Text style={styles.bookLabel}>{t('readingTimer.bookLabel')}</Text>
              <Text style={styles.bookTitle} numberOfLines={2}>
                {bookTitle}
              </Text>
            </View>

            <View style={styles.timerBlock}>
              <Text style={styles.timerLabel}>{t('readingTimer.elapsed')}</Text>
              <Text
                style={[styles.timerValue, status === 'running' && styles.timerValueActive]}
              >
                {formatElapsedTime(elapsed)}
              </Text>
            </View>

            <View style={styles.fields}>
              <TextField
                label={t('readingTimer.startPage')}
                value={startPageInput}
                onChangeText={(text) => {
                  setStartPageInput(text);
                  clearError();
                }}
                placeholder={t('readingTimer.startPagePlaceholder')}
                keyboardType="number-pad"
                error={
                  errorKey === 'startPageRequired'
                    ? t('readingTimer.errors.startPageRequired')
                    : undefined
                }
              />
              <TextField
                label={t('readingTimer.endPage')}
                value={endPageInput}
                onChangeText={(text) => {
                  setEndPageInput(text);
                  clearError();
                }}
                placeholder={t('readingTimer.endPagePlaceholder')}
                keyboardType="number-pad"
                error={
                  errorKey === 'endPageRequired' || errorKey === 'endBeforeStart'
                    ? t(`readingTimer.errors.${errorKey}`)
                    : undefined
                }
              />
              <Text style={styles.totalPages}>
                {t('readingTimer.totalPages', { count: totalPages })}
              </Text>
            </View>

            <View style={styles.controls}>
              {status === 'idle' ? (
                <Button
                  label={t('readingTimer.start')}
                  onPress={handleStart}
                  fullWidth
                />
              ) : null}

              {status === 'running' ? (
                <View style={styles.controlRow}>
                  <Button
                    label={t('readingTimer.pause')}
                    onPress={handlePause}
                    variant="secondary"
                    style={styles.controlButton}
                  />
                  <Button
                    label={t('readingTimer.finishAndSave')}
                    onPress={handleFinishAndSave}
                    style={styles.controlButton}
                  />
                </View>
              ) : null}

              {status === 'paused' ? (
                <View style={styles.controlRow}>
                  <Button
                    label={t('readingTimer.resume')}
                    onPress={handleResume}
                    variant="secondary"
                    style={styles.controlButton}
                  />
                  <Button
                    label={t('readingTimer.finishAndSave')}
                    onPress={handleFinishAndSave}
                    style={styles.controlButton}
                  />
                </View>
              ) : null}

              <Button
                label={t('readingTimer.cancel')}
                onPress={handleClose}
                variant="ghost"
                fullWidth
              />
            </View>
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    paddingHorizontal: spacing.screen,
  },
  dialog: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    maxHeight: '90%',
  },
  title: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.semibold,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  bookRow: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  bookLabel: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  bookTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.medium,
    color: colors.primary,
  },
  timerBlock: {
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.secondary,
  },
  timerLabel: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  timerValue: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.medium,
    color: colors.text,
    letterSpacing: 1,
  },
  timerValueActive: {
    color: colors.primary,
  },
  fields: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  totalPages: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  controls: {
    gap: spacing.md,
  },
  controlRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  controlButton: {
    flex: 1,
  },
});

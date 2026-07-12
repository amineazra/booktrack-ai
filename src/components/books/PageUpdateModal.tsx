import { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { colors, radius, spacing, typography } from '@/lib/theme';

type PageUpdateErrorKey = 'required' | 'negative' | 'exceedsTotal';

interface PageUpdateModalProps {
  visible: boolean;
  currentPage: number;
  totalPages: number;
  onClose: () => void;
  onSave: (newPage: number) => void;
}

export function PageUpdateModal({
  visible,
  currentPage,
  totalPages,
  onClose,
  onSave,
}: PageUpdateModalProps) {
  const { t } = useTranslation();
  const [newPageInput, setNewPageInput] = useState('');
  const [errorKey, setErrorKey] = useState<PageUpdateErrorKey | null>(null);

  useEffect(() => {
    if (visible) {
      setNewPageInput(String(currentPage));
      setErrorKey(null);
    }
  }, [visible, currentPage]);

  const handleSave = () => {
    const trimmed = newPageInput.trim();

    if (!trimmed) {
      setErrorKey('required');
      return;
    }

    const parsed = Number(trimmed);

    if (Number.isNaN(parsed)) {
      setErrorKey('required');
      return;
    }

    if (parsed < 0) {
      setErrorKey('negative');
      return;
    }

    if (parsed > totalPages) {
      setErrorKey('exceedsTotal');
      return;
    }

    onSave(parsed);
    onClose();
  };

  const handleClose = () => {
    setErrorKey(null);
    onClose();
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
          <Text style={styles.title}>{t('bookDetail.pageUpdate.title')}</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{t('bookDetail.pageUpdate.currentPage')}</Text>
            <Text style={styles.infoValue}>
              {t('bookDetail.pagesValue', { count: currentPage })}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{t('bookDetail.pageUpdate.totalPages')}</Text>
            <Text style={styles.infoValue}>
              {t('bookDetail.pageUpdate.totalPagesValue', { count: totalPages })}
            </Text>
          </View>

          <TextField
            label={t('bookDetail.pageUpdate.newPage')}
            value={newPageInput}
            onChangeText={(text) => {
              setNewPageInput(text);
              if (errorKey) {
                setErrorKey(null);
              }
            }}
            placeholder={t('bookDetail.pageUpdate.newPagePlaceholder')}
            keyboardType="number-pad"
            error={errorKey ? t(`bookDetail.pageUpdate.errors.${errorKey}`) : undefined}
          />

          <View style={styles.actions}>
            <Button
              label={t('bookDetail.pageUpdate.cancel')}
              variant="secondary"
              onPress={handleClose}
              style={styles.actionButton}
            />
            <Button
              label={t('bookDetail.pageUpdate.save')}
              onPress={handleSave}
              style={styles.actionButton}
            />
          </View>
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
    gap: spacing.lg,
  },
  title: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  infoLabel: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  infoValue: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
});

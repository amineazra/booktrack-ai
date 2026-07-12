import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { RecommendationCard } from '@/components/books/RecommendationCard';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  CHIP_PROMPT_KEYS,
  DISCOVER_QUICK_CHIPS,
  MOCK_DISCOVER_RECOMMENDATIONS,
  type DiscoverQuickChipKey,
} from '@/lib/mockDiscoverData';
import { colors, radius, sizes, spacing, typography } from '@/lib/theme';
import type { RecommendationItem } from '@/types/books';

export function DiscoverScreen() {
  const { t, i18n } = useTranslation();
  const [prompt, setPrompt] = useState('');
  const [activeChip, setActiveChip] = useState<DiscoverQuickChipKey | null>(null);

  const recommendations = useMemo<RecommendationItem[]>(
    () =>
      MOCK_DISCOVER_RECOMMENDATIONS.map((item) => ({
        ...item,
        reason: t(item.reasonKey),
      })),
    [t, i18n.language],
  );

  const handleChipPress = (chipKey: DiscoverQuickChipKey) => {
    setActiveChip(chipKey);
    setPrompt(t(CHIP_PROMPT_KEYS[chipKey]));
  };

  const handleAddToLibrary = (_id: string) => {
    // Static UI placeholder — library sync will be wired later.
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.eyebrow}>{t('discover.eyebrow')}</Text>
            <Text style={styles.title}>{t('discover.title')}</Text>
            <Text style={styles.description}>{t('discover.description')}</Text>
          </View>

          <View style={styles.promptSection}>
            <View style={styles.promptInputWrap}>
              <Text style={styles.promptIcon}>{t('discover.promptIcon')}</Text>
              <TextInput
                value={prompt}
                onChangeText={(text) => {
                  setPrompt(text);
                  if (activeChip) {
                    setActiveChip(null);
                  }
                }}
                placeholder={t('discover.promptPlaceholder')}
                placeholderTextColor={colors.textMuted}
                style={styles.promptInput}
                multiline
                textAlignVertical="top"
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipRow}
            >
              {DISCOVER_QUICK_CHIPS.map((chipKey) => (
                <Chip
                  key={chipKey}
                  label={t(`discover.chips.${chipKey}`)}
                  active={activeChip === chipKey}
                  onPress={() => handleChipPress(chipKey)}
                  style={styles.chip}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.resultsSection}>
            <SectionLabel label={t('discover.suggestions')} />
            {recommendations.map((recommendation) => (
              <View key={recommendation.id} style={styles.recommendationBlock}>
                <RecommendationCard recommendation={recommendation} />
                <Button
                  label={t('discover.addToLibrary')}
                  variant="secondary"
                  fullWidth
                  onPress={() => handleAddToLibrary(recommendation.id)}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.section,
    gap: spacing.xxl,
  },
  header: {
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
  eyebrow: {
    fontSize: typography.size.xs,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.size.xxxl,
    fontWeight: typography.weight.semibold,
    color: colors.text,
  },
  description: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
  },
  promptSection: {
    gap: spacing.md,
  },
  promptInputWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    backgroundColor: colors.secondary,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: sizes.searchHeight,
  },
  promptIcon: {
    fontSize: typography.size.lg,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  promptInput: {
    flex: 1,
    fontSize: typography.size.md,
    color: colors.text,
    minHeight: 72,
    padding: 0,
  },
  chipRow: {
    gap: spacing.sm,
    paddingRight: spacing.screen,
  },
  chip: {
    flexShrink: 0,
  },
  resultsSection: {
    gap: spacing.sm,
  },
  recommendationBlock: {
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
});

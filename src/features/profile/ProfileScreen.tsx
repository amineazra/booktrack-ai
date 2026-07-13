import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { changeAppLanguage, type AppLanguage } from '@/i18n';
import { MOCK_LIBRARY_BOOKS } from '@/lib/mockLibraryData';
import { MOCK_USER } from '@/lib/mockHomeData';
import { MOCK_PROFILE_USER, PROFILE_SETTINGS_KEYS } from '@/lib/mockProfileData';
import { MOCK_STATS_SUMMARY } from '@/lib/mockStatsData';
import { colors, radius, spacing, typography } from '@/lib/theme';

function formatReadingTime(
  minutes: number,
  t: (key: string, options?: Record<string, unknown>) => string,
) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0 && mins > 0) {
    return t('stats.durationHoursMinutes', { hours, minutes: mins });
  }
  if (hours > 0) {
    return t('stats.durationHours', { count: hours });
  }
  return t('stats.durationMinutes', { count: mins });
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statRowLabel}>{label}</Text>
      <Text style={styles.statRowValue}>{value}</Text>
    </View>
  );
}

function SettingsRow({
  label,
  onPress,
  chevron,
}: {
  label: string;
  onPress: () => void;
  chevron: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.settingsRow, pressed && styles.settingsRowPressed]}
    >
      <Text style={styles.settingsLabel}>{label}</Text>
      <Text style={styles.settingsChevron}>{chevron}</Text>
    </Pressable>
  );
}

export function ProfileScreen() {
  const { t, i18n } = useTranslation();
  const currentLanguage: AppLanguage = i18n.language === 'en' ? 'en' : 'tr';
  const numberLocale = currentLanguage === 'tr' ? 'tr-TR' : 'en-US';
  const formatNumber = (value: number) => value.toLocaleString(numberLocale);

  const handleLanguageChange = async (language: AppLanguage) => {
    if (language !== currentLanguage) {
      await changeAppLanguage(language);
    }
  };

  const handleSettingsPress = (_key: (typeof PROFILE_SETTINGS_KEYS)[number]) => {
    // Static UI placeholder — settings flows will be wired later.
  };

  const handleLogout = () => {
    // Static UI placeholder — auth logout will be wired later.
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{t('profile.eyebrow')}</Text>
          <Text style={styles.title}>{t('profile.title')}</Text>
        </View>

        <Card style={styles.userCard}>
          <View style={styles.userRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{MOCK_USER.name}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{MOCK_USER.name}</Text>
              <Text style={styles.userEmail}>{MOCK_PROFILE_USER.email}</Text>
              <Text style={styles.userMeta}>
                {t('profile.memberSince', { year: MOCK_PROFILE_USER.memberSinceYear })}
              </Text>
            </View>
          </View>
          <Text style={styles.userSummary}>
            {t('profile.readingSummary', {
              books: formatNumber(MOCK_STATS_SUMMARY.booksFinished),
              hours: formatNumber(MOCK_STATS_SUMMARY.totalHours),
            })}
          </Text>
        </Card>

        <View style={styles.section}>
          <SectionLabel label={t('profile.readingStats')} />
          <Card style={styles.statsCard}>
            <StatRow
              label={t('stats.booksFinished')}
              value={formatNumber(MOCK_STATS_SUMMARY.booksFinished)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.totalPages')}
              value={formatNumber(MOCK_STATS_SUMMARY.totalPages)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.totalReadingTime')}
              value={t('stats.hoursShort', { count: MOCK_STATS_SUMMARY.totalHours })}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('profile.libraryBooks')}
              value={formatNumber(MOCK_LIBRARY_BOOKS.length)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('profile.currentStreak')}
              value={t('stats.streakDays', { count: MOCK_STATS_SUMMARY.currentStreakDays })}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.longestStreak')}
              value={t('stats.streakDays', { count: MOCK_STATS_SUMMARY.longestStreakDays })}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('profile.weekPages')}
              value={formatNumber(MOCK_STATS_SUMMARY.weekPages)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('profile.weekReadingTime')}
              value={formatReadingTime(MOCK_STATS_SUMMARY.weekMinutes, t)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('profile.monthPages')}
              value={formatNumber(MOCK_STATS_SUMMARY.monthPages)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('profile.monthReadingTime')}
              value={formatReadingTime(MOCK_STATS_SUMMARY.monthMinutes, t)}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.avgPace')}
              value={t('stats.avgPaceValue', {
                count: MOCK_STATS_SUMMARY.avgPacePagesPerHour,
              })}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.booksThisYear')}
              value={t('stats.booksProgress', {
                current: MOCK_STATS_SUMMARY.booksThisYear,
                goal: MOCK_STATS_SUMMARY.yearlyGoal,
              })}
            />
            <View style={styles.divider} />
            <StatRow
              label={t('stats.favoriteGenre')}
              value={t(MOCK_STATS_SUMMARY.favoriteGenreKey)}
            />
          </Card>
        </View>

        <View style={styles.section}>
          <SectionLabel label={t('profile.language')} />
          <Card style={styles.languageCard}>
            <Text style={styles.languageHint}>{t('profile.languageHint')}</Text>
            <View style={styles.languageRow}>
              <Chip
                label={t('settings.languageTr')}
                active={currentLanguage === 'tr'}
                onPress={() => handleLanguageChange('tr')}
              />
              <Chip
                label={t('settings.languageEn')}
                active={currentLanguage === 'en'}
                onPress={() => handleLanguageChange('en')}
              />
            </View>
          </Card>
        </View>

        <Card variant="accent" style={styles.privacyCard}>
          <View style={styles.privacyHeader}>
            <Text style={styles.privacyIcon}>{t('profile.privacyIcon')}</Text>
            <Text style={styles.privacyTitle}>{t('profile.privacyTitle')}</Text>
          </View>
          <Text style={styles.privacyBody}>{t('profile.privacyBody')}</Text>
        </Card>

        <View style={styles.section}>
          <SectionLabel label={t('profile.settings')} />
          <Card padded={false} style={styles.settingsCard}>
            {PROFILE_SETTINGS_KEYS.map((key, index) => (
              <View key={key}>
                {index > 0 ? <View style={styles.divider} /> : null}
                <SettingsRow
                  label={t(`profile.settingsItems.${key}`)}
                  chevron={t('profile.settingsChevron')}
                  onPress={() => handleSettingsPress(key)}
                />
              </View>
            ))}
          </Card>
        </View>

        <Button
          label={t('profile.logout')}
          variant="secondary"
          fullWidth
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.section,
    gap: spacing.xxl,
  },
  header: {
    paddingTop: spacing.lg,
    gap: spacing.xs,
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
  userCard: {
    gap: spacing.lg,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.semibold,
    color: colors.primary,
  },
  userInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  userName: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  userEmail: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  userMeta: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  userSummary: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.md,
  },
  statsCard: {
    gap: spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  statRowLabel: {
    flex: 1,
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  statRowValue: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.medium,
    color: colors.text,
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  languageCard: {
    gap: spacing.md,
  },
  languageHint: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  languageRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  privacyCard: {
    gap: spacing.md,
  },
  privacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  privacyIcon: {
    fontSize: typography.size.lg,
  },
  privacyTitle: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.medium,
    color: colors.text,
  },
  privacyBody: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  settingsCard: {
    overflow: 'hidden',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  settingsRowPressed: {
    backgroundColor: colors.secondary,
  },
  settingsLabel: {
    flex: 1,
    fontSize: typography.size.md,
    color: colors.text,
  },
  settingsChevron: {
    fontSize: typography.size.xl,
    color: colors.textMuted,
  },
  logoutButton: {
    borderColor: colors.destructive,
  },
});

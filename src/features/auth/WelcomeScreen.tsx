import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import type { RootStackParamList } from '@/navigation/types';
import { colors, radius, spacing, typography } from '@/lib/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <View style={styles.hero}>
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>{t('auth.welcome.icon')}</Text>
          </View>
          <Text style={styles.eyebrow}>{t('auth.welcome.eyebrow')}</Text>
          <Text style={styles.title}>{t('common.appName')}</Text>
          <Text style={styles.description}>{t('auth.welcome.description')}</Text>
        </View>

        <View style={styles.actions}>
          <Button
            label={t('auth.welcome.login')}
            onPress={() => navigation.navigate('Login')}
            fullWidth
            size="lg"
          />
          <Button
            label={t('auth.welcome.register')}
            onPress={() => navigation.navigate('Register')}
            variant="secondary"
            fullWidth
            size="lg"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.screen,
    paddingVertical: spacing.section,
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  iconWrap: {
    width: 88,
    height: 88,
    borderRadius: radius.full,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  icon: {
    fontSize: typography.size.xxxl,
  },
  eyebrow: {
    fontSize: typography.size.xs,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.semibold,
    color: colors.text,
    textAlign: 'center',
  },
  description: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
    maxWidth: 320,
  },
  actions: {
    gap: spacing.md,
  },
});

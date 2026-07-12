import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import type { RootStackParamList } from '@/navigation/types';
import { colors, spacing, typography } from '@/lib/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: false, password: false });

  const handleSubmit = () => {
    const nextErrors = {
      email: !email.trim(),
      password: !password.trim(),
    };
    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  const handleForgotPassword = () => {
    // Static UI placeholder — password reset will be wired later.
  };

  const clearFieldError = (field: 'email' | 'password') => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.eyebrow}>{t('auth.login.eyebrow')}</Text>
            <Text style={styles.title}>{t('auth.login.title')}</Text>
            <Text style={styles.subtitle}>{t('auth.login.subtitle')}</Text>
          </View>

          <View style={styles.form}>
            <TextField
              label={t('auth.login.email')}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                clearFieldError('email');
              }}
              placeholder={t('auth.login.emailPlaceholder')}
              keyboardType="email-address"
              textContentType="emailAddress"
              error={errors.email ? t('auth.errors.required') : undefined}
            />
            <TextField
              label={t('auth.login.password')}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                clearFieldError('password');
              }}
              placeholder={t('auth.login.passwordPlaceholder')}
              secureTextEntry
              textContentType="password"
              error={errors.password ? t('auth.errors.required') : undefined}
            />

            <Pressable
              onPress={handleForgotPassword}
              style={({ pressed }) => [styles.forgotLink, pressed && styles.pressed]}
            >
              <Text style={styles.forgotText}>{t('auth.login.forgotPassword')}</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Button
              label={t('auth.login.submit')}
              onPress={handleSubmit}
              fullWidth
              size="lg"
            />

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>{t('auth.login.noAccount')}</Text>
              <Pressable
                onPress={() => navigation.navigate('Register')}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.switchLink}>{t('auth.login.registerLink')}</Text>
              </Pressable>
            </View>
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
    flexGrow: 1,
    paddingHorizontal: spacing.screen,
    paddingVertical: spacing.section,
    justifyContent: 'space-between',
    gap: spacing.xxl,
  },
  header: {
    gap: spacing.sm,
    paddingTop: spacing.lg,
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
  subtitle: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
  },
  form: {
    gap: spacing.lg,
  },
  forgotLink: {
    alignSelf: 'flex-end',
  },
  forgotText: {
    fontSize: typography.size.sm,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  footer: {
    gap: spacing.lg,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    flexWrap: 'wrap',
  },
  switchText: {
    fontSize: typography.size.sm,
    color: colors.textMuted,
  },
  switchLink: {
    fontSize: typography.size.sm,
    color: colors.primary,
    fontWeight: typography.weight.medium,
  },
  pressed: {
    opacity: 0.88,
  },
});

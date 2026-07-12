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

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

type RegisterErrors = {
  displayName: boolean;
  email: boolean;
  password: boolean;
  passwordConfirm: boolean;
};

const EMPTY_ERRORS: RegisterErrors = {
  displayName: false,
  email: false,
  password: false,
  passwordConfirm: false,
};

export function RegisterScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [errors, setErrors] = useState<RegisterErrors>(EMPTY_ERRORS);

  const handleSubmit = () => {
    const nextErrors = {
      displayName: !displayName.trim(),
      email: !email.trim(),
      password: !password.trim(),
      passwordConfirm: !passwordConfirm.trim(),
    };
    setErrors(nextErrors);

    if (
      nextErrors.displayName ||
      nextErrors.email ||
      nextErrors.password ||
      nextErrors.passwordConfirm
    ) {
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  const clearFieldError = (field: keyof RegisterErrors) => {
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
            <Text style={styles.eyebrow}>{t('auth.register.eyebrow')}</Text>
            <Text style={styles.title}>{t('auth.register.title')}</Text>
            <Text style={styles.subtitle}>{t('auth.register.subtitle')}</Text>
          </View>

          <View style={styles.form}>
            <TextField
              label={t('auth.register.displayName')}
              value={displayName}
              onChangeText={(text) => {
                setDisplayName(text);
                clearFieldError('displayName');
              }}
              placeholder={t('auth.register.displayNamePlaceholder')}
              autoCapitalize="words"
              textContentType="name"
              error={errors.displayName ? t('auth.errors.required') : undefined}
            />
            <TextField
              label={t('auth.register.email')}
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                clearFieldError('email');
              }}
              placeholder={t('auth.register.emailPlaceholder')}
              keyboardType="email-address"
              textContentType="emailAddress"
              error={errors.email ? t('auth.errors.required') : undefined}
            />
            <TextField
              label={t('auth.register.password')}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                clearFieldError('password');
              }}
              placeholder={t('auth.register.passwordPlaceholder')}
              secureTextEntry
              textContentType="newPassword"
              error={errors.password ? t('auth.errors.required') : undefined}
            />
            <TextField
              label={t('auth.register.passwordConfirm')}
              value={passwordConfirm}
              onChangeText={(text) => {
                setPasswordConfirm(text);
                clearFieldError('passwordConfirm');
              }}
              placeholder={t('auth.register.passwordConfirmPlaceholder')}
              secureTextEntry
              textContentType="newPassword"
              error={errors.passwordConfirm ? t('auth.errors.required') : undefined}
            />
          </View>

          <View style={styles.footer}>
            <Button
              label={t('auth.register.submit')}
              onPress={handleSubmit}
              fullWidth
              size="lg"
            />

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>{t('auth.register.hasAccount')}</Text>
              <Pressable
                onPress={() => navigation.navigate('Login')}
                style={({ pressed }) => pressed && styles.pressed}
              >
                <Text style={styles.switchLink}>{t('auth.register.loginLink')}</Text>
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
  footer: {
    gap: spacing.lg,
    paddingBottom: spacing.lg,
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

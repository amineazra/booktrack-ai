import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useTranslation } from 'react-i18next';
import { changeAppLanguage, initI18n } from './src/i18n';

function LoadingScreen() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#1B2838" />
      <StatusBar style="auto" />
    </View>
  );
}

function AppContent() {
  const { t, i18n } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>{t('common.appName')}</Text>
      <Text style={styles.title}>{t('home.welcome')}</Text>
      <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
      <Text style={styles.message}>{t('home.startMessage')}</Text>

      <Text style={styles.languageLabel}>{t('settings.language')}</Text>
      <View style={styles.languageRow}>
        <Pressable
          style={[
            styles.languageButton,
            i18n.language === 'tr' && styles.languageButtonActive,
          ]}
          onPress={() => changeAppLanguage('tr')}
        >
          <Text
            style={[
              styles.languageButtonText,
              i18n.language === 'tr' && styles.languageButtonTextActive,
            ]}
          >
            {t('settings.languageTr')}
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.languageButton,
            i18n.language === 'en' && styles.languageButtonActive,
          ]}
          onPress={() => changeAppLanguage('en')}
        >
          <Text
            style={[
              styles.languageButtonText,
              i18n.language === 'en' && styles.languageButtonTextActive,
            ]}
          >
            {t('settings.languageEn')}
          </Text>
        </Pressable>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initI18n()
      .then(() => setReady(true))
      .catch(() => setReady(true));
  }, []);

  if (!ready) {
    return <LoadingScreen />;
  }

  return <AppContent />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3EF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  appName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E8A838',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontSize: 15,
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  languageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 12,
  },
  languageRow: {
    flexDirection: 'row',
    gap: 12,
  },
  languageButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E2DC',
    backgroundColor: '#FFFFFF',
  },
  languageButtonActive: {
    backgroundColor: '#1B2838',
    borderColor: '#1B2838',
  },
  languageButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1B2838',
  },
  languageButtonTextActive: {
    color: '#FFFFFF',
  },
});

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources, type AppLanguage } from './resources';

export const LANGUAGE_STORAGE_KEY = '@app_language';

export type { AppLanguage };

async function resolveInitialLanguage(): Promise<AppLanguage> {
  const saved = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (saved === 'tr' || saved === 'en') {
    return saved;
  }

  const deviceLanguage = Localization.getLocales()[0]?.languageCode;
  return deviceLanguage === 'en' ? 'en' : 'tr';
}

let initPromise: Promise<void> | null = null;

export function initI18n(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const lng = await resolveInitialLanguage();

      await i18n.use(initReactI18next).init({
        resources,
        lng,
        fallbackLng: 'tr',
        interpolation: {
          escapeValue: false,
        },
        compatibilityJSON: 'v4',
      });
    })();
  }

  return initPromise;
}

export async function changeAppLanguage(language: AppLanguage): Promise<void> {
  await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  await i18n.changeLanguage(language);
}

export default i18n;

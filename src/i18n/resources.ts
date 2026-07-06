import en from './locales/en.json';
import tr from './locales/tr.json';

export const resources = {
  tr: { translation: tr },
  en: { translation: en },
} as const;

export type AppLanguage = keyof typeof resources;

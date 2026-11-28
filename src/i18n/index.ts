import i18next, { type i18n } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { FALLBACK_LANGUAGE, LANGUAGES, type Language } from './config';
import { en } from './locales/en';
import { es } from './locales/es';

const resources = {
  es: { translation: es },
  en: { translation: en },
};

const createInstance = (language: Language) => {
  const instance = i18next.createInstance();

  void instance.use(initReactI18next).init({
    lng: language,
    resources,
    supportedLngs: [...LANGUAGES],
    fallbackLng: FALLBACK_LANGUAGE,
    initAsync: false,
    interpolation: {
      escapeValue: false,
    },
  });

  return instance;
};

/* One instance per language: each page renders with the language of its URL, also at prerender time. */
export const i18nInstances: Record<Language, i18n> = {
  es: createInstance('es'),
  en: createInstance('en'),
};

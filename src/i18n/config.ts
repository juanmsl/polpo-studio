export const LANGUAGES = ['es', 'en'] as const;

export type Language = (typeof LANGUAGES)[number];

export const FALLBACK_LANGUAGE: Language = 'en';

export const LANGUAGE_STORAGE_KEY = 'polpo:language';

export const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

/** Language of a pathname's prefix (/es/…, /en/…), if any. */
export const getPathLanguage = (pathname: string): Language | null => {
  const segment = pathname.split('/')[1];

  return isLanguage(segment) ? segment : null;
};

/** Client-only: stored choice → first supported browser language → fallback. */
export const getPreferredLanguage = (): Language => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (isLanguage(stored)) {
      return stored;
    }
  } catch {}

  const browserLanguage = navigator.languages.map(language => language.split('-')[0].toLowerCase()).find(isLanguage);

  return browserLanguage ?? FALLBACK_LANGUAGE;
};

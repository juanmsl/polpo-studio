export const LANGUAGES = ['es', 'en'] as const;

export type Language = (typeof LANGUAGES)[number];

export const FALLBACK_LANGUAGE: Language = 'en';

export const LANGUAGE_STORAGE_KEY = 'polpo:language';

export const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

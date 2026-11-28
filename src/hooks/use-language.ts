import { useTranslation } from 'react-i18next';

import { isLanguage, type Language } from '@/i18n/config';

/** Language of the current page and the other one, for the language switch. */
export const useLanguage = () => {
  const { i18n } = useTranslation();
  const language: Language = isLanguage(i18n.language) ? i18n.language : 'es';
  const other: Language = language === 'es' ? 'en' : 'es';

  return { language, other };
};

import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { isLanguage, type Language } from '@/i18n/config';
import { useAlternatePath } from '@/routes/use-alternate-path';

export const LanguageSwitch = () => {
  const { t, i18n } = useTranslation();
  const current: Language = isLanguage(i18n.language) ? i18n.language : 'es';
  const target: Language = current === 'es' ? 'en' : 'es';
  const path = useAlternatePath(target);

  return (
    <Link
      to={path}
      hrefLang={target}
      lang={target}
      aria-label={t('language.switchToLabel')}
      className='inline-flex min-h-11 items-center font-code text-small tracking-[0.06em] uppercase text-foreground-soft transition-colors duration-(--duration-fast) ease-out hover:text-accent-text'
    >
      {t('language.switchTo')}
    </Link>
  );
};

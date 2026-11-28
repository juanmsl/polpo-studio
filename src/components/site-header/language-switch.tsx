import { cn } from 'polpo/helpers';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { useLanguage } from '@/hooks/use-language';
import { LANGUAGES } from '@/i18n/config';
import { useAlternatePath } from '@/routes/use-alternate-path';

const useLanguageLinks = () => {
  const { language, other } = useLanguage();
  const alternatePath = useAlternatePath(other);
  const currentPath = useAlternatePath(language);

  return LANGUAGES.map(code => ({
    code,
    isCurrent: code === language,
    path: code === language ? currentPath : alternatePath,
  }));
};

/** Desktop: "ES | EN" segmented links, current one highlighted. */
export const LanguageSegmented = () => {
  const { t } = useTranslation();
  const links = useLanguageLinks();

  return (
    <nav aria-label={t('language.label')}>
      <ul className='flex items-center gap-0.5 rounded-pill border border-border p-[3px]'>
        {links.map(({ code, isCurrent, path }) => (
          <li key={code}>
            <Link
              to={path}
              hrefLang={code}
              lang={code}
              aria-current={isCurrent ? 'true' : undefined}
              className={cn(
                'flex rounded-pill px-2.5 py-1.5 font-code text-small tracking-[0.06em] transition-colors duration-(--duration-fast)',
                isCurrent ? 'bg-accent/18 text-accent-text' : 'text-foreground-soft hover:text-foreground',
              )}
            >
              <span aria-hidden>{t(`language.short.${code}`)}</span>
              <span className='sr-only'>{t(`language.names.${code}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

/** Mobile and tablet: pill showing the current language; tapping it switches to the other one. */
export const LanguagePill = () => {
  const { t } = useTranslation();
  const { language, other } = useLanguage();
  const path = useAlternatePath(other);

  return (
    <Link
      to={path}
      hrefLang={other}
      aria-label={t('language.switchLabel', {
        current: t(`language.names.${language}`),
        target: t(`language.names.${other}`),
      })}
      className='touch-target flex items-center justify-center rounded-pill border border-border px-3 py-2 font-code text-small tracking-[0.06em] text-foreground'
    >
      {t(`language.short.${language}`)}
    </Link>
  );
};

/** Open mobile menu: "Español" / "English" chips. */
export const LanguageChips = () => {
  const { t } = useTranslation();
  const links = useLanguageLinks();

  return (
    <nav aria-label={t('language.label')}>
      <ul className='flex gap-2'>
        {links.map(({ code, isCurrent, path }) => (
          <li key={code}>
            <Link
              to={path}
              hrefLang={code}
              lang={code}
              aria-current={isCurrent ? 'true' : undefined}
              className={cn(
                'touch-target flex items-center rounded-pill border px-3 py-1.5 font-code text-small',
                isCurrent
                  ? 'border-accent-ui/70 bg-accent-ui/14 text-accent-text'
                  : 'border-border text-foreground-soft hover:text-foreground',
              )}
            >
              {t(`language.names.${code}`)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

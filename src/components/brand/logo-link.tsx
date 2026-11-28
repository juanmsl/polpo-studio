import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { LogoMark } from './logo-mark';

import { useLanguage } from '@/hooks/use-language';
import { getPath } from '@/routes/paths';

/** Navigation logo linking to the home page. */
export const LogoLink = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <Link
      to={getPath('home', language)}
      aria-label={t('nav.home')}
      className='inline-flex min-h-11 items-center rounded-sm text-[1.25rem] lg:text-[1.5rem]'
    >
      <LogoMark />
    </Link>
  );
};

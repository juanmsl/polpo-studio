import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import isotypeUrl from '@/assets/brand/isotype-p-lines.svg?url';
import { useLanguage } from '@/hooks/use-language';
import { getPath } from '@/routes/paths';

/*
 * Navigation logo: [P]OLPO studio. The isotype replaces the first letter at 1.2× the cap height,
 * sitting on the baseline, and takes the active palette's accent-ui (accent in dark, accent-deep in light,
 * so light palettes like Lime stay visible). The SVG is used as a mask.
 */
export const LogoLink = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <Link
      to={getPath('home', language)}
      aria-label={t('nav.home')}
      className='inline-flex min-h-11 items-center rounded-sm text-[1.25rem] text-foreground lg:text-[1.5rem]'
    >
      <span aria-hidden className='inline-flex items-baseline leading-none'>
        <span
          className='inline-block size-[0.955em] bg-accent-ui forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none'
          style={{ mask: `url("${isotypeUrl}") center / contain no-repeat` }}
        />
        <span className='-ml-[0.097em] font-bold tracking-[0.02em]'>OLPO</span>
        <span className='ml-[0.31em] font-code text-[0.458em] text-foreground-soft'>studio</span>
      </span>
    </Link>
  );
};

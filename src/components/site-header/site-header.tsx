import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { LanguagePill, LanguageSegmented } from './language-switch';
import { MobileMenu } from './mobile-menu';
import { NAV_ITEMS } from './nav-items';

import { LogoLink } from '@/components/brand/logo-link';
import { useLanguage } from '@/hooks/use-language';
import { getPath } from '@/routes/paths';
import { useCurrentRoute } from '@/routes/use-current-route';

export const SiteHeader = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const currentRoute = useCurrentRoute();

  return (
    <header className='fixed inset-x-0 top-0 z-40'>
      {/* Background fade so the nav stays legible over content and line illustrations. */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-background to-transparent'
      />

      <div className='relative mx-auto flex max-w-[90rem] items-center justify-between px-(--page-gutter) pt-4 lg:px-16 lg:pt-8'>
        <LogoLink />

        <nav aria-label={t('nav.label')} className='hidden lg:block'>
          <ul className='flex items-center gap-9'>
            {NAV_ITEMS.map(item => (
              <li key={item.key}>
                <Link
                  to={item.getHref(language)}
                  aria-current={item.key !== 'process' && currentRoute === item.routeId ? 'page' : undefined}
                  className='text-[0.9375rem] text-foreground-soft transition-colors duration-(--duration-fast) hover:text-foreground aria-[current=page]:text-foreground'
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='hidden items-center gap-5 lg:flex'>
          <LanguageSegmented />
          <Link
            to={getPath('contact', language)}
            className='flex min-h-11 items-center rounded-pill bg-foreground px-[1.125rem] text-[0.875rem] font-semibold text-background'
          >
            {t('nav.startProject')}
          </Link>
        </div>

        <div className='flex items-center gap-2 lg:hidden'>
          <LanguagePill />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

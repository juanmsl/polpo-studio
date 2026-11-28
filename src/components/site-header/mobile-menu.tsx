import { useMediaQuery } from 'polpo/hooks';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LuEqual, LuX } from 'react-icons/lu';
import { Link, useLocation } from 'react-router';

import { LanguageChips, LanguagePill } from './language-switch';
import { NAV_ITEMS } from './nav-items';

import { LogoLink } from '@/components/brand/logo-link';
import { useLanguage } from '@/hooks/use-language';
import { getPath } from '@/routes/paths';
import { useCurrentRoute } from '@/routes/use-current-route';

const MENU_ID = 'site-menu';

const iconButtonClassName =
  'flex size-11 items-center justify-center rounded-pill border border-border bg-surface text-foreground';

/** Mobile and tablet navigation: a full-screen modal dialog. */
export const MobileMenu = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const currentRoute = useCurrentRoute();
  const { pathname, hash } = useLocation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isDesktop = useMediaQuery('(width >= 64rem)');

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };

  const close = () => dialogRef.current?.close();

  // Close after navigating, and when the layout switches to the desktop nav.
  useEffect(() => {
    close();
  }, [pathname, hash]);

  useEffect(() => {
    if (isDesktop) {
      close();
    }
  }, [isDesktop]);

  return (
    <>
      <button
        type='button'
        aria-label={t('nav.openMenu')}
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={open}
        className={iconButtonClassName}
      >
        <LuEqual aria-hidden className='size-5' />
      </button>

      <dialog
        ref={dialogRef}
        id={MENU_ID}
        aria-label={t('nav.menu')}
        onClose={() => setIsOpen(false)}
        className='overlay-dialog size-full bg-background text-foreground'
      >
        <div className='flex min-h-full flex-col px-(--page-gutter) pt-4 pb-9'>
          <div className='flex items-center justify-between'>
            <LogoLink />
            <div className='flex items-center gap-2'>
              <LanguagePill />
              <button
                type='button'
                aria-label={t('nav.closeMenu')}
                onClick={close}
                autoFocus
                className={iconButtonClassName}
              >
                <LuX aria-hidden className='size-5' />
              </button>
            </div>
          </div>

          <nav aria-label={t('nav.label')} className='mt-14'>
            <ol className='flex flex-col gap-1.5'>
              {NAV_ITEMS.map((item, index) => (
                <li key={item.key}>
                  <Link
                    to={item.getHref(language)}
                    aria-current={item.key !== 'process' && currentRoute === item.routeId ? 'page' : undefined}
                    className='flex items-baseline gap-3.5 py-2.5'
                  >
                    <span aria-hidden className='font-code text-small tracking-[0.06em] text-accent-text'>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className='text-header1 leading-(--text-header1--line-height) font-semibold tracking-[-0.02em]'>
                      {t(`nav.${item.key}`)}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className='mt-auto flex flex-col gap-4 pt-10'>
            <LanguageChips />
            <Link
              to={getPath('contact', language)}
              className='flex items-center justify-center gap-2.5 rounded-pill bg-accent-ui px-6 py-[0.9375rem] text-button leading-(--text-button--line-height) font-semibold text-on-accent transition-colors duration-(--duration-fast) hover:bg-accent-2'
            >
              {t('nav.startProject')}
              <span aria-hidden>→</span>
            </Link>
            <p className='m-0 font-code text-small tracking-[0.06em] text-foreground-soft'>{t('nav.contactLine')}</p>
          </div>
        </div>
      </dialog>
    </>
  );
};

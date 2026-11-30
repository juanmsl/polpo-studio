import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { NAV_ITEMS } from '@/components/site-header/nav-items';
import { SERVICES } from '@/content/services';
import { useLanguage } from '@/hooks/use-language';
import { LANGUAGES } from '@/i18n/config';
import { cn } from '@/lib/cn';
import { openCookiePreferences } from '@/lib/cookie-consent';
import { getPath } from '@/routes/paths';
import { useAlternatePath } from '@/routes/use-alternate-path';

const columnTitle = 'm-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase';
const linkClass =
  'text-body leading-(--text-body--line-height) transition-colors duration-(--duration-fast) hover:text-accent-text';

/** 06 · Pie de página: POLPO in outline, columns and the bottom bar. */
export const SiteFooter = () => {
  const { t } = useTranslation();
  const { language, other } = useLanguage();
  const alternatePath = useAlternatePath(other);
  const serviceLinks = t('footer.servicesLinks', { returnObjects: true });
  const tagline = t('footer.tagline', { returnObjects: true });
  const email = t('contactSection.direct.email');
  const whatsapp = t('contactSection.direct.whatsapp');

  return (
    <footer className='border-t border-border bg-background px-(--page-gutter) pt-16 pb-10 lg:px-24 lg:pt-20'>
      <p
        aria-hidden
        className='footer-wordmark m-0 text-center font-bold leading-[0.9] tracking-[0.02em] whitespace-nowrap lg:text-left'
      >
        POLPO
      </p>

      <div className='mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:flex lg:justify-between'>
        <div className='col-span-2 flex flex-col gap-3 lg:col-span-1'>
          <p className='m-0 hidden text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em] lg:block'>
            {t('footer.brand')}
          </p>
          <p className='m-0 text-body leading-(--text-body--line-height) text-foreground-soft lg:max-w-[18.75rem]'>
            {tagline.map(line => (
              <span key={line} className='block'>
                {line}
              </span>
            ))}
          </p>
        </div>

        <nav aria-label={t('footer.navigation')} className='flex flex-col gap-3'>
          <p className={columnTitle}>{t('footer.navigation')}</p>
          <ul className='flex flex-col gap-3'>
            {NAV_ITEMS.map(item => (
              <li key={item.key}>
                <Link to={item.getHref(language)} className={linkClass}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='hidden flex-col gap-3 lg:flex'>
          <p className={columnTitle}>{t('footer.services')}</p>
          <ul className='flex flex-col gap-3'>
            {serviceLinks.map((label, index) => (
              <li key={label}>
                <Link
                  to={getPath('service', language, { slug: SERVICES[index]?.slugs[language] })}
                  className={linkClass}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link to={getPath('services', language)} className={linkClass}>
                {t('footer.allServices')} <span aria-hidden>→</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className='hidden flex-col gap-3 lg:flex'>
          <p className={columnTitle}>{t('footer.contact')}</p>
          <ul className='flex flex-col gap-3'>
            <li>
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} className={linkClass}>
                WhatsApp
              </a>
            </li>
            <li className='text-body leading-(--text-body--line-height)'>{t('footer.location')}</li>
          </ul>
        </div>

        <div className='flex flex-col gap-3'>
          <p className={columnTitle}>{t('footer.social')}</p>
          {/* Profiles are not defined yet: shown as text until the real URLs exist. */}
          <ul className='flex flex-col gap-3'>
            {t('footer.socialLinks', { returnObjects: true }).map(network => (
              <li key={network} className='text-body leading-(--text-body--line-height)'>
                {network}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={t('legal.footerColumn')} className='flex flex-col gap-3'>
          <p className={columnTitle}>{t('legal.footerColumn')}</p>
          <ul className='flex flex-col gap-3'>
            <li>
              <Link to={getPath('privacy', language)} className={linkClass}>
                {t('legal.footerPrivacy')}
              </Link>
            </li>
            <li>
              <Link to={getPath('terms', language)} className={linkClass}>
                {t('legal.footerTerms')}
              </Link>
            </li>
            <li>
              <button type='button' onClick={openCookiePreferences} className={cn(linkClass, 'text-left')}>
                {t('legal.footerCookies')}
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className='mt-12 flex flex-col gap-3 border-t border-border pt-6 font-code text-small leading-4 tracking-[0.06em] lg:flex-row lg:items-center lg:justify-between'>
        <p className='m-0 text-foreground-soft'>{t('footer.copyright')}</p>
        <div className='flex items-center gap-3 lg:contents'>
          <p className='m-0 flex items-center gap-1.5'>
            {LANGUAGES.map((code, index) => (
              <span key={code} className='flex items-center gap-1.5'>
                {index > 0 && <span aria-hidden>/</span>}
                {code === language ? (
                  <span aria-current='true'>{t(`language.short.${code}`)}</span>
                ) : (
                  <Link
                    to={alternatePath}
                    hrefLang={code}
                    lang={code}
                    className='touch-target text-foreground-soft hover:text-foreground'
                  >
                    <span aria-hidden>{t(`language.short.${code}`)}</span>
                    <span className='sr-only'>{t(`language.names.${code}`)}</span>
                  </Link>
                )}
              </span>
            ))}
          </p>
          <span aria-hidden className='text-foreground-soft lg:hidden'>
            ·
          </span>
          <button
            type='button'
            onClick={() => window.scrollTo({ top: 0 })}
            className='touch-target text-accent-text hover:text-foreground'
          >
            {t('footer.backToTop')} <span aria-hidden>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

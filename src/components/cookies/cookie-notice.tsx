import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/cn';
import { saveCookieConsent, useCookieConsent, type CookieConsent } from '@/lib/cookie-consent';
import { getPath } from '@/routes/paths';

const pillButton =
  'inline-flex min-h-11 items-center rounded-pill px-[1.125rem] text-button leading-5 font-semibold transition-colors duration-(--duration-fast)';

/**
 * Aviso de cookies (Figma 07): card at the bottom left with Aceptar / Solo necesarias / Configurar.
 * "Configurar" shows the two categories; measurement is off until the visitor turns it on.
 */
export const CookieNotice = () => {
  const { consent, isOpen } = useCookieConsent();

  // Mounted only while open, so reopening it starts again from the saved choice.
  return isOpen ? <CookieCard consent={consent} /> : null;
};

const CookieCard = ({ consent }: { consent: CookieConsent | null }) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [measurement, setMeasurement] = useState(consent === 'all');
  const titleId = useId();
  const measurementId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'cookie-notice fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3.5 rounded-[1.125rem] border border-border bg-surface px-6 py-[1.375rem]',
        'shadow-[0_16px_20px_rgb(0_0_0/0.4)] scheme-light:shadow-[0_16px_32px_rgb(77_51_153/0.12)]',
        'md:right-auto md:bottom-6 md:left-6 md:w-[26.25rem]',
      )}
    >
      <h2 id={titleId} className='m-0 text-button leading-5 font-semibold'>
        {t('cookies.title')}
      </h2>
      <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{t('cookies.text')}</p>

      {isConfiguring && (
        <div className='flex flex-col gap-3 border-t border-border pt-3.5'>
          <div className='flex items-start justify-between gap-4'>
            <div>
              <p className='m-0 text-label leading-[1.375rem] font-semibold'>{t('cookies.necessaryLabel')}</p>
              <p className='m-0 text-small leading-4 text-foreground-soft'>{t('cookies.necessaryHint')}</p>
            </div>
            <input
              type='checkbox'
              checked
              disabled
              aria-label={t('cookies.necessaryLabel')}
              className='cookie-switch'
            />
          </div>
          <div className='flex items-start justify-between gap-4'>
            <label htmlFor={measurementId}>
              <span className='block text-label leading-[1.375rem] font-semibold'>{t('cookies.measurementLabel')}</span>
              <span className='block text-small leading-4 text-foreground-soft'>{t('cookies.measurementHint')}</span>
            </label>
            <input
              id={measurementId}
              type='checkbox'
              checked={measurement}
              onChange={event => setMeasurement(event.target.checked)}
              className='cookie-switch'
            />
          </div>
          <Link
            to={getPath('privacy', language)}
            className='self-start font-code text-small leading-4 tracking-[0.06em] text-accent-text underline-offset-4 hover:underline'
          >
            {t('cookies.policy')}
          </Link>
        </div>
      )}

      <div className='flex flex-wrap items-center gap-2.5'>
        {isConfiguring ? (
          <button
            type='button'
            onClick={() => saveCookieConsent(measurement ? 'all' : 'necessary')}
            className={cn(pillButton, 'bg-accent-ui text-on-accent hover:bg-accent-2')}
          >
            {t('cookies.save')}
          </button>
        ) : (
          <>
            <button
              type='button'
              onClick={() => saveCookieConsent('all')}
              className={cn(pillButton, 'bg-accent-ui text-on-accent hover:bg-accent-2')}
            >
              {t('cookies.accept')}
            </button>
            <button
              type='button'
              onClick={() => saveCookieConsent('necessary')}
              className={cn(pillButton, 'border border-border hover:border-foreground/40')}
            >
              {t('cookies.necessary')}
            </button>
            <button
              type='button'
              onClick={() => setIsConfiguring(true)}
              className='touch-target inline-flex items-center px-1 font-code text-small leading-4 tracking-[0.06em] text-accent-text hover:text-foreground'
            >
              {t('cookies.configure')}
            </button>
          </>
        )}
      </div>
    </section>
  );
};

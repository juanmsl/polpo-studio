import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/cn';
import { saveCookieConsent, useCookieConsent, type CookieConsent } from '@/lib/cookie-consent';

const pillButton =
  'inline-flex min-h-11 items-center rounded-pill px-[1.125rem] text-button leading-5 font-semibold transition-colors duration-(--duration-fast)';
const primaryButton = cn(pillButton, 'bg-accent-ui text-on-accent hover:bg-accent-2');
const secondaryButton = cn(pillButton, 'border border-border hover:border-foreground/40');

/**
 * Aviso de cookies (Figma 07 and 17): card at the bottom left with Aceptar / Solo necesarias / Configurar.
 * "Configurar" grows the same card into two switches; measurement is off until the visitor turns it on.
 * "Preferencias de cookies" (footer) and the privacy page reopen it straight in that state.
 */
export const CookieNotice = () => {
  const { consent, isOpen, isConfiguring } = useCookieConsent();

  // Mounted only while open, so reopening it starts again from the saved choice.
  return isOpen ? <CookieCard consent={consent} startConfiguring={isConfiguring} /> : null;
};

type CookieCardProps = {
  consent: CookieConsent | null;
  startConfiguring: boolean;
};

const CookieCard = ({ consent, startConfiguring }: CookieCardProps) => {
  const { t } = useTranslation();
  const [isConfiguring, setIsConfiguring] = useState(startConfiguring);
  const [measurement, setMeasurement] = useState(consent === 'all');
  const titleId = useId();
  const necessaryId = useId();
  const measurementId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        'cookie-notice fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3.5 rounded-[1.125rem] bg-surface px-6 py-[1.375rem]',
        'shadow-[0_16px_20px_rgb(0_0_0/0.4)] scheme-light:shadow-[0_16px_32px_rgb(77_51_153/0.12)]',
        'md:right-auto md:bottom-6 md:left-6 md:w-[26.25rem]',
        isConfiguring ? 'border-2 border-accent-ui' : 'border border-border',
      )}
    >
      <h2 id={titleId} className='m-0 text-button leading-5 font-semibold'>
        {t(isConfiguring ? 'cookies.configureTitle' : 'cookies.title')}
      </h2>
      <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>
        {t(isConfiguring ? 'cookies.configureText' : 'cookies.text')}
      </p>

      {isConfiguring && (
        <div className='flex flex-col'>
          <div className='flex items-center justify-between gap-4 border-t border-border py-3.5'>
            <div className='flex flex-col gap-1'>
              <p id={necessaryId} className='m-0 text-label leading-5 font-semibold'>
                {t('cookies.necessaryLabel')}
              </p>
              <p className='m-0 text-small leading-[1.125rem] text-foreground-soft'>{t('cookies.necessaryHint')}</p>
            </div>
            <div className='flex shrink-0 items-center gap-2'>
              <span aria-hidden className='font-code text-[0.625rem] tracking-[0.04em] text-foreground-soft'>
                {t('cookies.alwaysOn')}
              </span>
              <input
                type='checkbox'
                role='switch'
                checked
                disabled
                aria-labelledby={necessaryId}
                aria-describedby={`${necessaryId}-state`}
                className='cookie-switch'
              />
              <span id={`${necessaryId}-state`} className='sr-only'>
                {t('cookies.alwaysOn')}
              </span>
            </div>
          </div>
          <div className='flex items-center justify-between gap-4 border-t border-border py-3.5'>
            <label htmlFor={measurementId} className='flex flex-col gap-1'>
              <span className='text-label leading-5 font-semibold'>{t('cookies.measurementLabel')}</span>
              <span className='text-small leading-[1.125rem] text-foreground-soft'>{t('cookies.measurementHint')}</span>
            </label>
            <input
              id={measurementId}
              type='checkbox'
              role='switch'
              checked={measurement}
              onChange={event => setMeasurement(event.target.checked)}
              className='cookie-switch'
            />
          </div>
        </div>
      )}

      <div className='flex flex-wrap items-center gap-2.5'>
        {isConfiguring ? (
          <>
            <button
              type='button'
              onClick={() => saveCookieConsent(measurement ? 'all' : 'necessary')}
              className={primaryButton}
            >
              {t('cookies.save')}
            </button>
            <button type='button' onClick={() => saveCookieConsent('all')} className={secondaryButton}>
              {t('cookies.acceptAll')}
            </button>
          </>
        ) : (
          <>
            <button type='button' onClick={() => saveCookieConsent('all')} className={primaryButton}>
              {t('cookies.accept')}
            </button>
            <button type='button' onClick={() => saveCookieConsent('necessary')} className={secondaryButton}>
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

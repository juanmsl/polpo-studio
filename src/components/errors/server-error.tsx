import { Typography } from 'polpo/components';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { TangledLines } from './tangled-lines';

import { buttonClasses } from '@/components/ui/button-styles';

/** Short reference to quote when writing to us, e.g. "7F3A‑21". */
const createRef = () => {
  const hex = Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toUpperCase()
    .padStart(4, '0');

  return `${hex}‑${String(Math.floor(Math.random() * 100)).padStart(2, '0')}`;
};

/** 500 (Figma 08 · Páginas de error): the lines got tangled; retry or write to us. */
export const ServerError = () => {
  const { t } = useTranslation();
  const [ref] = useState(createRef);
  const email = t('contactSection.direct.email');

  return (
    <>
      <title>{t('serverError.metaTitle')}</title>
      <meta name='robots' content='noindex' />

      <main className='relative isolate flex min-h-dvh items-center overflow-hidden'>
        <div className='flex w-full flex-col gap-12 px-(--page-gutter) pt-28 pb-16 lg:flex-row lg:items-center lg:justify-between lg:pt-24'>
          <div className='flex flex-col items-start gap-5 lg:max-w-[37.5rem] lg:gap-6'>
            <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-accent-text uppercase'>
              {t('serverError.eyebrow', { ref })}
            </p>
            <Typography variant='header1' as='h1' noPadding className='m-0'>
              {t('serverError.title')}
            </Typography>
            <Typography
              variant='body'
              as='p'
              noPadding
              className='m-0 max-w-[33.75rem] text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
            >
              {t('serverError.text')}
            </Typography>
            <div className='flex flex-wrap items-center gap-3'>
              <button type='button' onClick={() => window.location.reload()} className={buttonClasses('primary')}>
                {t('serverError.retry')}
              </button>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(`Error 500 · ${ref}`)}`}
                className={buttonClasses('secondary')}
              >
                {t('serverError.write')}
              </a>
            </div>
            <p className='m-0 flex items-center gap-2 font-code text-small leading-4 text-foreground-soft'>
              <span aria-hidden className='size-2 rounded-pill bg-accent-ui' />
              {t('serverError.status')}
            </p>
          </div>
          <TangledLines className='w-full max-w-[32.5rem] self-center lg:w-[32.5rem] lg:shrink-0' />
        </div>
      </main>
    </>
  );
};

import { Typography } from 'polpo/components';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { Ribbon } from '@/components/lines/ribbon';
import { Chip } from '@/components/ui/chip';
import { SectionLabel } from '@/components/ui/section-label';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/cn';
import { SECTION_IDS } from '@/routes/paths';

type Stage = {
  name: string;
  duration: string;
  description: string;
  descriptionShort: string;
  deliverables: Array<string>;
};

type ClientItem = { name: string; status: 'done' | 'review' | 'progress'; label: string };

/* Example data for the client space preview. */
const CLIENT_PROGRESS = 62;

const STATUS_ICON: Record<ClientItem['status'], string> = { done: '✓', review: '●', progress: '○' };

/** Client space preview (example data): project progress and deliverables. */
const ClientPanel = () => {
  const { t } = useTranslation();
  const items = t('processSection.clients.items', { returnObjects: true }) as Array<ClientItem>;

  return (
    <figure aria-label={t('processSection.clients.previewLabel')} className='m-0 w-full'>
      <div className='flex flex-col gap-[1.125rem] rounded-lg border border-border bg-surface-2 px-7 pt-6 pb-7'>
        <div className='flex items-start justify-between gap-4'>
          <p className='m-0 text-button leading-5 font-semibold'>{t('processSection.clients.project')}</p>
          <p className='m-0 font-code text-small leading-4 tracking-[0.06em] whitespace-nowrap text-accent-text uppercase'>
            {t('processSection.clients.stage')} · {CLIENT_PROGRESS} %
          </p>
        </div>
        <div className='h-1.5 overflow-hidden rounded-[6px] bg-line-base'>
          <div className='client-progress h-full rounded-[6px] bg-accent-ui' style={{ width: `${CLIENT_PROGRESS}%` }} />
        </div>
        <ul className='flex flex-col'>
          {items.map(item => (
            <li key={item.name} className='flex min-h-[3.75rem] items-center gap-3 border-t border-border py-3'>
              <span
                aria-hidden
                className={cn(
                  'w-4 font-code text-code',
                  item.status === 'review' ? 'text-accent-text' : 'text-foreground-soft',
                )}
              >
                {STATUS_ICON[item.status]}
              </span>
              <span className='flex-1 text-body'>{item.name}</span>
              {item.status === 'review' ? (
                <span className='rounded-pill bg-accent-ui px-6 py-[0.9375rem] text-button leading-5 font-semibold text-on-accent'>
                  <span className='sr-only'>{item.label}: </span>
                  {t('processSection.clients.review')}
                </span>
              ) : (
                <span className='font-code text-small tracking-[0.06em] text-foreground-soft uppercase'>
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
};

/** 03 · Proceso: stages with a line that advances with the scroll, and the client space teaser. */
export const ProcessSection = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const titleId = useId();
  const headerRef = useReveal<HTMLDivElement>();
  const clientsRef = useReveal<HTMLDivElement>();
  const { ref: timelineRef, progress } = useScrollProgress<HTMLDivElement>();
  const stages = t('processSection.stages', { returnObjects: true }) as Array<Stage>;
  const activeStages = Math.max(1, Math.ceil(progress * stages.length));

  return (
    <section
      id={SECTION_IDS.process[language]}
      aria-labelledby={titleId}
      className='scroll-mt-24 px-(--page-gutter) pt-[4.5rem] pb-20 lg:px-24 lg:pt-[7.5rem] lg:pb-32'
    >
      <div ref={headerRef} data-reveal className='flex flex-col gap-4'>
        <div className='reveal' style={revealIndex(0)}>
          <SectionLabel>{t('processSection.label')}</SectionLabel>
        </div>
        <Typography
          variant='header1'
          as='h2'
          id={titleId}
          noPadding
          className='reveal m-0 max-w-[19ch]'
          style={revealIndex(1)}
        >
          {t('processSection.title')}
        </Typography>
        <Typography
          variant='body'
          as='p'
          noPadding
          className='reveal m-0 text-foreground-soft lg:max-w-[38.75rem] lg:text-[length:var(--text-header4)] lg:leading-(--text-header4--line-height)'
          style={revealIndex(2)}
        >
          <span className='lg:hidden'>{t('processSection.introShort')}</span>
          <span className='hidden lg:inline'>{t('processSection.intro')}</span>
        </Typography>
      </div>

      <div ref={timelineRef} className='relative mt-8 lg:mt-14'>
        {/* Desktop: ribbon with one dot per stage and a progress bar. */}
        <div aria-hidden className='relative hidden h-[7.75rem] lg:block'>
          <Ribbon seed={5} lines={20} className='absolute inset-x-0 top-[2rem] h-12 w-full opacity-75' />
          {stages.map((stage, index) => (
            <span
              key={stage.name}
              className={cn(
                'absolute top-[3.5rem] size-3 -translate-1/2 rounded-pill border transition-all duration-(--duration-base)',
                index < activeStages ? 'border-accent-ui bg-accent-ui' : 'border-foreground-soft bg-background',
                index === activeStages - 1 && 'size-4',
              )}
              style={{ left: `calc(${index * 25}% + 1.5rem + 0.375rem)` }}
            />
          ))}
          <div className='absolute inset-x-0 bottom-0 h-0.5 bg-line-base'>
            <div className='h-full bg-accent-ui' style={{ width: `${progress * 100}%` }} />
          </div>
        </div>

        <ol className='relative mt-0 grid gap-0 lg:mt-14 lg:grid-cols-4'>
          {/* Mobile: vertical line that fills with the scroll. */}
          <span aria-hidden className='absolute top-2 bottom-8 left-[0.3125rem] w-0.5 bg-line-base lg:hidden'>
            <span className='block w-full bg-accent-ui' style={{ height: `${progress * 100}%` }} />
          </span>
          {stages.map((stage, index) => {
            const isActive = index < activeStages;

            return (
              <li
                key={stage.name}
                className={cn(
                  'relative flex flex-col gap-2 pb-8 pl-7 transition-opacity duration-(--duration-slow) lg:gap-3.5 lg:px-6 lg:pb-0',
                  !isActive && 'opacity-45',
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-0.5 left-0 size-3 rounded-pill border lg:hidden',
                    isActive ? 'border-accent-ui bg-accent-ui' : 'border-foreground-soft bg-background',
                  )}
                />
                <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-accent-text uppercase'>
                  {String(index + 1).padStart(2, '0')} · {stage.duration}
                </p>
                <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
                  {stage.name}
                </h3>
                <p className='m-0 text-label leading-[1.375rem] text-foreground-soft lg:max-w-[16.5rem]'>
                  <span className='lg:hidden'>{stage.descriptionShort}</span>
                  <span className='hidden lg:inline'>{stage.description}</span>
                </p>
                <ul aria-label={t('processSection.deliverablesLabel')} className='hidden flex-col gap-1.5 pt-2 lg:flex'>
                  {stage.deliverables.map(deliverable => (
                    <li key={deliverable} className='font-code text-small leading-4 tracking-[0.06em] text-foreground'>
                      → {deliverable}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>

      <div
        ref={clientsRef}
        data-reveal
        className='reveal-host mt-4 rounded-[1.25rem] border border-border bg-surface p-5 lg:mt-14 lg:flex lg:items-center lg:gap-14 lg:rounded-xl lg:px-12 lg:py-11'
      >
        <div className='reveal flex flex-col items-start gap-4 lg:max-w-[32.5rem]' style={revealIndex(0)}>
          <Chip isActive>{t('processSection.clients.badge').toUpperCase()}</Chip>
          <Typography
            variant='header3'
            as='h3'
            noPadding
            className='m-0 lg:text-[length:var(--text-header2)] lg:leading-(--text-header2--line-height) lg:tracking-[-0.02em]'
          >
            {t('processSection.clients.title')}
          </Typography>
          <Typography
            variant='body'
            as='p'
            noPadding
            className='m-0 hidden text-foreground-soft lg:block lg:max-w-[30rem]'
          >
            {t('processSection.clients.description')}
          </Typography>
          {/* Mobile summary instead of the full preview. */}
          <div className='flex w-full flex-col gap-2 lg:hidden'>
            <div className='h-1.5 overflow-hidden rounded-[6px] bg-line-base'>
              <div className='h-full rounded-[6px] bg-accent-ui' style={{ width: `${CLIENT_PROGRESS}%` }} />
            </div>
            <p className='m-0 font-code text-small leading-5 text-foreground-soft'>
              {t('processSection.clients.stage')} · {CLIENT_PROGRESS} %
              <br />
              {t('processSection.clients.pendingSummary')}
            </p>
          </div>
        </div>
        <div className='reveal hidden flex-1 lg:block' style={revealIndex(1)}>
          <ClientPanel />
        </div>
      </div>
    </section>
  );
};

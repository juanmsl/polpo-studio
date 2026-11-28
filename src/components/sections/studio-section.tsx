import { Typography } from 'polpo/components';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { MiniCore } from '@/components/lines/mini-core';
import { SectionLabel } from '@/components/ui/section-label';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/cn';

type Principle = { title: string; description: string };

/** Manifesto that lights up word by word (texto-suave → texto) as it scrolls into view. */
const Manifesto = ({ text }: { text: string }) => {
  const { ref, progress } = useScrollProgress<HTMLParagraphElement>({ start: 0.9, end: 0.6 });
  const words = text.split(' ');
  const lit = Math.round(progress * words.length);

  return (
    <p
      ref={ref}
      className='m-0 text-body leading-(--text-body--line-height) lg:max-w-[40rem] lg:text-header4 lg:leading-(--text-header4--line-height)'
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={cn(
            'manifesto-word transition-colors duration-(--duration-base)',
            index < lit ? 'text-foreground' : 'text-foreground-soft',
          )}
        >
          {word}
          {index < words.length - 1 && ' '}
        </span>
      ))}
    </p>
  );
};

/** 04 · Estudio: manifesto, small Núcleo and three principles. */
export const StudioSection = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();
  const principles = t('studioSection.principles', { returnObjects: true }) as Array<Principle>;

  return (
    <section
      id={t('studioSection.id')}
      aria-labelledby={titleId}
      className='scroll-mt-24 px-(--page-gutter) pt-[4.5rem] pb-20 lg:px-24 lg:pt-[7.5rem] lg:pb-32'
    >
      <div ref={ref} data-reveal>
        <div className='flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12'>
          <div className='flex flex-col gap-4 lg:max-w-[47.5rem] lg:gap-6'>
            <div className='reveal' style={revealIndex(0)}>
              <SectionLabel>{t('studioSection.label')}</SectionLabel>
            </div>
            <Typography variant='header1' as='h2' id={titleId} noPadding className='reveal m-0' style={revealIndex(1)}>
              {t('studioSection.titleStart')}
              <span className='text-accent-text'>{t('studioSection.titleAccent')}</span>
              {t('studioSection.titleEnd')}
            </Typography>
            <div className='reveal' style={revealIndex(2)}>
              <Manifesto text={t('studioSection.manifesto')} />
            </div>
            <Typography
              variant='body'
              as='p'
              noPadding
              className='reveal m-0 hidden text-foreground-soft lg:block lg:max-w-[40rem]'
              style={revealIndex(3)}
            >
              {t('studioSection.origin')}
            </Typography>
          </div>
          <MiniCore className='reveal h-60 w-full shrink-0 lg:size-[25rem]' />
        </div>

        <ol className='mt-7 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:items-start'>
          {principles.map((principle, index) => (
            <li
              key={principle.title}
              className='reveal flex flex-col gap-3 rounded-lg border border-border bg-surface px-7 pt-7 pb-8'
              style={revealIndex(index + 4)}
            >
              <span className='font-code text-small leading-4 tracking-[0.06em] text-accent-text'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
                {principle.title}
              </h3>
              <p className='m-0 text-body leading-(--text-body--line-height) text-foreground-soft'>
                {principle.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

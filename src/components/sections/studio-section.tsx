import { Typography } from 'polpo/components';
import { Fragment, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { MiniCore } from '@/components/lines/mini-core';
import { SectionLabel } from '@/components/ui/section-label';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/cn';

type Principle = { title: string; description: string };

/* `glue`: no space before the word (e.g. the final period). */
type LitWord = { word: string; isAccent?: boolean; glue?: boolean };

/** Text that lights up word by word (texto-suave → texto, accent words → acento) as it scrolls into view. */
const ScrollLitText = ({
  words,
  as: Tag = 'p',
  className,
  id,
  start = 0.9,
  end = 0.6,
}: {
  words: Array<LitWord>;
  as?: 'p' | 'h2';
  className?: string;
  id?: string;
  start?: number;
  end?: number;
}) => {
  const { ref, progress } = useScrollProgress<HTMLParagraphElement & HTMLHeadingElement>({ start, end });
  const lit = Math.round(progress * words.length);

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map(({ word, isAccent, glue }, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && !glue && ' '}
          <span
            className={cn(
              'transition-colors duration-(--duration-base)',
              index < lit ? (isAccent ? 'text-accent-text' : 'text-foreground') : 'text-foreground-soft',
            )}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
};

const toWords = (text: string, isAccent = false): Array<LitWord> =>
  text
    .split(' ')
    .filter(Boolean)
    .map(word => ({ word, isAccent }));

/** 04 · Estudio: manifesto, small Núcleo and three principles. */
export const StudioSection = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();
  const coreSlotRef = useRef<HTMLDivElement>(null);
  const titleEnd = t('studioSection.titleEnd');
  const titleWords: Array<LitWord> = [
    ...toWords(t('studioSection.titleStart')),
    ...toWords(t('studioSection.titleAccent'), true),
    ...toWords(titleEnd).map((item, index) => ({ ...item, glue: index === 0 && !titleEnd.startsWith(' ') })),
  ];
  const principles = t('studioSection.principles', { returnObjects: true }) as Array<Principle>;

  return (
    <section
      id={t('studioSection.id')}
      aria-labelledby={titleId}
      className='relative isolate scroll-mt-24 px-(--page-gutter) pt-[4.5rem] pb-20 lg:px-24 lg:pt-[7.5rem] lg:pb-32'
    >
      <MiniCore slotRef={coreSlotRef} className='-z-10' />
      <div ref={ref} data-reveal>
        <div className='flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12'>
          <div className='flex flex-col gap-4 lg:max-w-[47.5rem] lg:gap-6'>
            <div className='reveal' style={revealIndex(0)}>
              <SectionLabel>{t('studioSection.label')}</SectionLabel>
            </div>
            <div className='reveal' style={revealIndex(1)}>
              <ScrollLitText
                as='h2'
                id={titleId}
                words={titleWords}
                start={0.95}
                end={0.7}
                className='m-0 text-header1 leading-(--text-header1--line-height) font-semibold tracking-[-0.03em]'
              />
            </div>
            <div className='reveal' style={revealIndex(2)}>
              <ScrollLitText
                words={toWords(t('studioSection.manifesto'))}
                className='m-0 text-body leading-(--text-body--line-height) lg:max-w-[40rem] lg:text-header4 lg:leading-(--text-header4--line-height)'
              />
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
          <div ref={coreSlotRef} aria-hidden className='h-60 w-full shrink-0 lg:size-[25rem]' />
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

import { Typography } from 'polpo/components';
import { useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { PageCta } from '@/components/inner/page-cta';
import { MiniCore } from '@/components/lines/mini-core';
import { SectionLabel } from '@/components/ui/section-label';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';

export const handle: RouteHandle = { routeId: 'studio' };

type Item = { title: string; description: string };
type Member = { name: string; role: string };

const monoLabel = 'm-0 font-code text-small leading-4 font-normal tracking-[0.06em] text-accent-text uppercase';

const Hero = () => {
  const { t } = useTranslation();
  const ref = useReveal<HTMLDivElement>();
  const coreSlotRef = useRef<HTMLDivElement>(null);

  return (
    <div className='relative isolate'>
      <MiniCore slotRef={coreSlotRef} className='-z-10' />
      <div
        ref={ref}
        data-reveal
        className='flex flex-col gap-10 px-(--page-gutter) pt-28 pb-16 md:pt-36 md:pb-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:pt-40 lg:pb-24'
      >
        <div className='flex flex-col items-start gap-6 lg:max-w-[40rem]'>
          <div className='reveal' style={revealIndex(0)}>
            <SectionLabel>{t('studioPage.label')}</SectionLabel>
          </div>
          <Typography variant='hero' as='h1' noPadding className='reveal m-0 max-w-[12ch]' style={revealIndex(1)}>
            {t('studioSection.titleStart')}
            <span className='text-accent-text'>{t('studioSection.titleAccent')}</span>
            {t('studioSection.titleEnd')}
          </Typography>
          <Typography
            variant='body'
            as='p'
            noPadding
            className='reveal m-0 max-w-[35rem] text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
            style={revealIndex(2)}
          >
            {t('studioPage.intro')}
          </Typography>
        </div>
        <div
          ref={coreSlotRef}
          aria-hidden
          className='aspect-[460/380] w-full max-w-[28.75rem] self-center lg:w-[28.75rem] lg:shrink-0'
        />
      </div>
    </div>
  );
};

const Why = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLElement>();
  const paragraphs = t('studioPage.why', { returnObjects: true });

  return (
    <section ref={ref} data-reveal aria-labelledby={titleId} className='inner-section'>
      <div className='flex flex-col gap-6 lg:flex-row lg:gap-16'>
        <div className='reveal flex flex-col gap-3 lg:w-[25rem] lg:shrink-0' style={revealIndex(0)}>
          <SectionLabel>{t('studioPage.whyLabel')}</SectionLabel>
          <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0 max-w-[14ch]'>
            {t('studioPage.whyTitle')}
          </Typography>
        </div>
        <div className='reveal flex max-w-[46.25rem] flex-col gap-5' style={revealIndex(1)}>
          {paragraphs.map(paragraph => (
            <Typography
              key={paragraph}
              variant='body'
              as='p'
              noPadding
              className='m-0 text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
            >
              {paragraph}
            </Typography>
          ))}
        </div>
      </div>
    </section>
  );
};

const Principles = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLElement>();
  const principles = t('studioPage.principles', { returnObjects: true }) as Array<Item>;

  return (
    <section ref={ref} data-reveal aria-labelledby={titleId} className='inner-section flex flex-col gap-8 lg:gap-10'>
      <h2 id={titleId} className={`reveal ${monoLabel}`} style={revealIndex(0)}>
        {t('studioPage.principlesLabel')}
      </h2>
      <ol className='grid items-start gap-4 lg:grid-cols-3'>
        {principles.map((principle, index) => (
          <li
            key={principle.title}
            className='reveal flex flex-col gap-2.5 rounded-[1.125rem] border border-border bg-surface px-7 pt-7 pb-[1.875rem]'
            style={revealIndex(index + 1)}
          >
            <span className='font-code text-small leading-4 tracking-[0.06em] text-accent-text'>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
              {principle.title}
            </h3>
            <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{principle.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

const Commitments = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLElement>();
  const commitments = t('studioPage.commitments', { returnObjects: true }) as Array<Item>;

  return (
    <section ref={ref} data-reveal aria-labelledby={titleId} className='inner-section flex flex-col gap-8 lg:gap-10'>
      <h2 id={titleId} className={`reveal ${monoLabel}`} style={revealIndex(0)}>
        {t('studioPage.commitmentsLabel')}
      </h2>
      <ul className='grid gap-6 md:grid-cols-2 md:gap-x-4 md:gap-y-8 lg:grid-cols-4 lg:gap-4'>
        {commitments.map((commitment, index) => (
          <li
            key={commitment.title}
            className='reveal flex flex-col gap-2 border-t-2 border-accent-ui pt-5'
            style={revealIndex(index + 1)}
          >
            <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
              {commitment.title}
            </h3>
            <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{commitment.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

const Team = () => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLElement>();
  const team = t('studioPage.team', { returnObjects: true }) as Array<Member>;

  return (
    <section ref={ref} data-reveal aria-labelledby={titleId} className='inner-section flex flex-col gap-8 lg:gap-10'>
      <div className='reveal flex flex-col gap-4 lg:gap-10' style={revealIndex(0)}>
        <SectionLabel>{t('studioPage.teamLabel')}</SectionLabel>
        <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0'>
          {t('studioPage.teamTitle')}
        </Typography>
      </div>
      <ul className='grid gap-8 md:grid-cols-3 md:gap-4'>
        {team.map((member, index) => (
          // Placeholders: every member has the same text until the team is defined.

          <li key={index} className='reveal flex flex-col gap-3' style={revealIndex(index + 1)}>
            <div
              role='img'
              aria-label={t('studioPage.photoPending')}
              className='aspect-[405/440] rounded-[1.25rem] border border-dashed border-border bg-surface'
            />
            <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
              {member.name}
            </h3>
            <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'>
              {member.role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

/** Página · Estudio (Figma 07; mobile and tablet in 15). */
const StudioPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <>
      <Seo
        title={t('studioPage.metaTitle')}
        description={t('studioPage.intro')}
        breadcrumb={[[t('nav.studio'), getPath('studio', language)]]}
      />

      <main>
        <Hero />
        <Why />
        <Principles />
        <Commitments />
        <Team />
        <PageCta
          title={t('studioPage.ctaTitle')}
          text={t('studioPage.ctaText')}
          idea={t('hero.suggestions', { returnObjects: true })[0]}
        />
      </main>
    </>
  );
};

export default StudioPage;

import { Typography } from 'polpo/components';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { HeroHeadline } from './hero-headline';
import { IdeaTerminal } from './idea-terminal';
import { ServicesMarquee } from './services-marquee';

import { LineBackground } from '@/components/lines/line-background';
import { useLanguage } from '@/hooks/use-language';
import { getPath } from '@/routes/paths';

const TITLE_ID = 'hero-title';

/** 00 · Banner: line background, headline, idea terminal and services marquee. */
export const HeroBanner = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <section aria-labelledby={TITLE_ID} className='relative isolate flex min-h-dvh flex-col overflow-hidden'>
      <LineBackground className='-z-10' />

      <div className='flex flex-1 flex-col justify-end px-(--page-gutter) pt-28 pb-14 md:pb-26 lg:px-24 lg:pb-[4.3rem]'>
        <div className='flex flex-col gap-[1.125rem] md:gap-[1.375rem] lg:gap-0'>
          <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-accent-text lg:text-[0.8125rem] lg:tracking-normal'>
            {t('hero.path')}
            <span className='ml-[2ch]'>
              <span aria-hidden>● </span>
              <span className='md:hidden'>{t('hero.statusShort')}</span>
              <span className='hidden md:inline'>{t('hero.status')}</span>
            </span>
          </p>

          <div className='lg:mt-[1.0625rem]'>
            <HeroHeadline id={TITLE_ID} />
          </div>

          <Typography
            variant='body'
            as='p'
            noPadding
            className='m-0 max-w-[21rem] text-foreground-soft md:max-w-[35rem] md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height) lg:mt-[1.375rem] lg:max-w-[30rem]'
          >
            <span className='md:hidden'>{t('hero.bodyShort')}</span>
            <span className='hidden md:inline'>{t('hero.body')}</span>
          </Typography>

          <div className='lg:mt-[2.875rem]'>
            <IdeaTerminal />
          </div>

          <Link
            to={getPath('projects', language)}
            className='mt-[1.875rem] hidden w-fit items-center gap-2 text-[0.9375rem] text-foreground/75 transition-colors duration-(--duration-fast) hover:text-foreground lg:inline-flex'
          >
            {t('hero.exploreProjects')}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <ServicesMarquee />
    </section>
  );
};

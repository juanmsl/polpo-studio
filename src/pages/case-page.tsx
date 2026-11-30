import { Typography } from 'polpo/components';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';

import NotFoundPage from './not-found-page';

import { type ProjectItem } from '@/components/sections/project-card';
import { ProjectVisual } from '@/components/sections/project-visual';
import { buttonClasses } from '@/components/ui/button-styles';
import { Chip } from '@/components/ui/chip';
import { SectionLabel } from '@/components/ui/section-label';
import { getProjectIndex, PROJECTS } from '@/content/projects';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';
import { ogImage } from '@/seo/site';
import { caseLd } from '@/seo/structured-data';

import type { CasePageContent } from '@/i18n/locales/case-pages.es';

export const handle: RouteHandle = { routeId: 'project' };

const monoLabel = 'm-0 font-code text-small leading-4 tracking-[0.06em] uppercase';
const visualFrame = 'relative overflow-hidden rounded-[1.25rem] border border-border bg-surface md:rounded-3xl';

/** Title on the left, text on the right (stacked in mobile); used by "El reto" and "La solución". */
const StoryRow = ({ label, title, text, titleId }: { label: string; title: string; text: string; titleId: string }) => (
  <div className='flex flex-col gap-6 lg:flex-row lg:gap-16'>
    <div className='reveal flex flex-col gap-3 lg:w-[25rem] lg:shrink-0' style={revealIndex(0)}>
      <SectionLabel>{label}</SectionLabel>
      <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0'>
        {title}
      </Typography>
    </div>
    <Typography
      variant='body'
      as='p'
      noPadding
      className='reveal m-0 max-w-[46.25rem] text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
      style={revealIndex(1)}
    >
      {text}
    </Typography>
  </div>
);

/** Página · Caso (Figma 07; mobile and tablet in 15). Example cases until the real ones exist. */
const CasePage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { slug } = useParams();
  const heroRef = useReveal<HTMLDivElement>();
  const challengeRef = useReveal<HTMLElement>();
  const solutionRef = useReveal<HTMLElement>();
  const builtRef = useReveal<HTMLElement>();
  const nextRef = useReveal<HTMLElement>();
  const challengeId = useId();
  const solutionId = useId();
  const builtId = useId();
  const index = getProjectIndex(slug);

  if (index < 0) {
    return <NotFoundPage />;
  }

  const project = PROJECTS[index];
  const items = t('projectsSection.items', { returnObjects: true }) as Array<ProjectItem>;
  const summary = items[index];
  const content = (t('casePages', { returnObjects: true }) as Array<CasePageContent>)[index];
  const path = getPath('project', language, { slug });
  const nextIndex = (index + 1) % PROJECTS.length;
  const next = items[nextIndex];
  const data = [
    [t('casePage.data.client'), content.client],
    [t('casePage.data.services'), content.services],
    [t('casePage.data.duration'), content.duration],
    [t('casePage.data.year'), summary.year],
  ];

  return (
    <>
      <Seo
        title={t('casePage.metaTitle', { name: content.client })}
        description={content.tagline}
        image={`case-${slug}`}
        type='article'
        breadcrumb={[
          [t('nav.projects'), getPath('projects', language)],
          [content.client, path],
        ]}
        entities={[
          caseLd({
            name: content.client,
            description: content.tagline,
            path,
            image: ogImage(`case-${slug}`, language),
            language,
          }),
        ]}
      />

      <main>
        <div ref={heroRef} data-reveal className='px-(--page-gutter) pt-28 pb-16 md:pt-36 md:pb-20 lg:pt-40 lg:pb-24'>
          <div className='flex flex-col items-start gap-6'>
            <div className='reveal flex flex-wrap items-center gap-3' style={revealIndex(0)}>
              <Link
                to={getPath('projects', language)}
                className={`${monoLabel} whitespace-pre text-foreground-soft transition-colors duration-(--duration-fast) hover:text-foreground`}
              >
                {`${t('casePage.eyebrow')}  /`}
              </Link>
              <Chip isActive>{t('casePage.badge')}</Chip>
              <p className={`${monoLabel} text-accent-text`}>
                {summary.type} · {summary.year}
              </p>
            </div>
            <Typography variant='hero' as='h1' noPadding className='reveal m-0' style={revealIndex(1)}>
              {content.client}
            </Typography>
            <Typography
              variant='body'
              as='p'
              noPadding
              className='reveal m-0 max-w-[40rem] text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
              style={revealIndex(2)}
            >
              {content.tagline}
            </Typography>
          </div>

          <figure
            aria-label={t('casePage.visualLabel')}
            className={`reveal project-card mt-10 aspect-[342/210] md:mt-14 md:aspect-[1248/560] ${visualFrame}`}
            style={revealIndex(3)}
          >
            <ProjectVisual kind={project.views.main} seed={index} className='absolute inset-0' />
          </figure>

          <dl className='reveal mt-10 grid grid-cols-2 gap-y-6 md:mt-14 lg:grid-cols-4' style={revealIndex(4)}>
            {data.map(([term, value]) => (
              <div key={term} className='flex flex-col gap-2 border-t border-border pt-5 pr-6'>
                <dt className={`${monoLabel} text-foreground-soft`}>{term}</dt>
                <dd className='m-0 text-body leading-(--text-body--line-height)'>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section ref={challengeRef} data-reveal aria-labelledby={challengeId} className='inner-section'>
          <StoryRow
            label={t('casePage.challengeLabel')}
            title={content.challengeTitle}
            text={content.challenge}
            titleId={challengeId}
          />
        </section>

        <section ref={solutionRef} data-reveal aria-labelledby={solutionId} className='inner-section'>
          <StoryRow
            label={t('casePage.solutionLabel')}
            title={content.solutionTitle}
            text={content.solution}
            titleId={solutionId}
          />
          <div className='mt-10 grid gap-8 md:grid-cols-2 md:gap-4 lg:mt-14'>
            {project.views.solution.map((kind, viewIndex) => (
              <figure
                key={kind}
                className='reveal project-card m-0 flex flex-col gap-4'
                style={revealIndex(viewIndex + 2)}
              >
                <div className={`aspect-[342/240] md:aspect-[608/400] ${visualFrame}`}>
                  <ProjectVisual kind={kind} seed={index + viewIndex + 1} className='absolute inset-0' />
                </div>
                <figcaption className={`${monoLabel} text-foreground-soft`}>{content.captions[viewIndex]}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          ref={builtRef}
          data-reveal
          aria-labelledby={builtId}
          className='inner-section flex flex-col gap-8 lg:gap-10'
        >
          <h2 id={builtId} className={`reveal ${monoLabel} font-normal text-accent-text`} style={revealIndex(0)}>
            {t('casePage.builtLabel')}
          </h2>
          <ul className='grid items-start gap-4 lg:grid-cols-3'>
            {content.built.map((item, itemIndex) => (
              <li
                key={item.title}
                className='reveal flex flex-col gap-2.5 rounded-[1.125rem] border border-border bg-surface px-7 pt-7 pb-[1.875rem]'
                style={revealIndex(itemIndex + 1)}
              >
                <span aria-hidden className='size-2.5 rounded-pill bg-accent-ui' />
                <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
                  {item.title}
                </h3>
                <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{item.description}</p>
              </li>
            ))}
          </ul>
          <p
            className='reveal m-0 max-w-[56.25rem] text-label leading-[1.375rem] text-foreground-soft'
            style={revealIndex(4)}
          >
            {t('casePage.note')}
          </p>
        </section>

        <section
          ref={nextRef}
          data-reveal
          aria-label={t('casePage.nextLabel')}
          className='inner-section flex flex-col gap-10 md:flex-row md:items-center md:justify-between'
        >
          <div className='reveal flex flex-col items-start gap-4' style={revealIndex(0)}>
            <SectionLabel>{t('casePage.nextLabel')}</SectionLabel>
            <Link
              to={getPath('project', language, { slug: next.slug })}
              className='max-w-[43.75rem] text-header1 leading-(--text-header1--line-height) font-semibold tracking-[-0.03em] transition-colors duration-(--duration-fast) hover:text-accent-text'
            >
              {next.nameShort}&nbsp;&nbsp;<span aria-hidden>→</span>
            </Link>
            <Link to={getPath('projects', language)} className={buttonClasses('secondary')}>
              {t('casePage.back')}
            </Link>
          </div>
          <div
            aria-hidden
            className={`reveal project-card aspect-[460/280] w-full md:w-[45%] lg:w-[28.75rem] lg:shrink-0 ${visualFrame}`}
            style={revealIndex(1)}
          >
            <ProjectVisual kind={PROJECTS[nextIndex].kind} seed={nextIndex} className='absolute inset-0' />
          </div>
        </section>
      </main>
    </>
  );
};

export default CasePage;

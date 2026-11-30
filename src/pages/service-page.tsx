import { Typography } from 'polpo/components';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';

import NotFoundPage from './not-found-page';

import { FaqSection } from '@/components/inner/faq-section';
import { PageCta } from '@/components/inner/page-cta';
import { LiveRibbon } from '@/components/lines/live-ribbon';
import { ProjectCard, type ProjectItem } from '@/components/sections/project-card';
import { buttonClasses } from '@/components/ui/button-styles';
import { Chip } from '@/components/ui/chip';
import { SectionLabel } from '@/components/ui/section-label';
import { getServiceIndex, SERVICES } from '@/content/services';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/cn';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';
import { serviceLd } from '@/seo/structured-data';

import type { ServicePageContent } from '@/i18n/locales/service-pages.es';

export const handle: RouteHandle = { routeId: 'service' };

type ServiceSummary = { title: string; projects: string };
type StageName = { name: string };

const number = (index: number) => String(index + 1).padStart(2, '0');

const Hero = ({ index, title, content }: { index: number; title: string; content: ServicePageContent }) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const ref = useReveal<HTMLDivElement>();
  const summary = (t('servicesSection.items', { returnObjects: true }) as Array<ServiceSummary>)[index];

  return (
    <div
      ref={ref}
      data-reveal
      className='flex flex-col gap-10 px-(--page-gutter) pt-28 pb-16 md:flex-row md:items-center md:gap-8 md:pt-36 md:pb-20 lg:gap-12 lg:pt-40 lg:pb-24'
    >
      <div className='flex flex-col items-start gap-6 md:flex-1 lg:max-w-[40rem]'>
        <p
          className='reveal m-0 font-code text-small leading-4 tracking-[0.06em] whitespace-pre text-accent-text uppercase'
          style={revealIndex(0)}
        >
          {`${t('servicePage.eyebrow')}  /  ${number(index)}`}
        </p>
        <Typography variant='hero' as='h1' noPadding className='reveal m-0 text-balance' style={revealIndex(1)}>
          {title}
        </Typography>
        <Typography
          variant='body'
          as='p'
          noPadding
          className='reveal m-0 max-w-[35rem] text-foreground-soft lg:text-[length:var(--text-header4)] lg:leading-(--text-header4--line-height)'
          style={revealIndex(2)}
        >
          {content.intro}
        </Typography>
        <div className='reveal flex flex-col items-start gap-4 lg:flex-row lg:items-center' style={revealIndex(3)}>
          <Link to={getPath('contact', language)} className={buttonClasses('primary')}>
            {t('servicePage.start')}
            <span aria-hidden>→</span>
          </Link>
          <Link to={getPath('projects', language)} className={buttonClasses('text')}>
            {summary.projects}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      <figure className='reveal m-0 flex flex-col gap-3 md:w-[45%] lg:w-[35rem] lg:shrink-0' style={revealIndex(2)}>
        <LiveRibbon seed={index} className='aspect-[4/3] w-full' />
        <figcaption className='font-code text-[0.6875rem] text-foreground-soft'>
          {t('servicePage.armLabel')} {number(index)} · {content.arm}
        </figcaption>
      </figure>
    </div>
  );
};

const Included = ({ content }: { content: ServicePageContent }) => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();

  return (
    <section aria-labelledby={titleId} className='inner-section'>
      <div ref={ref} data-reveal className='flex flex-col gap-8 lg:gap-10'>
        <div className='reveal flex flex-col gap-4 lg:gap-10' style={revealIndex(0)}>
          <SectionLabel>{t('servicePage.includedLabel')}</SectionLabel>
          <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0 max-w-[20ch] text-balance'>
            {content.includedTitle}
          </Typography>
        </div>
        <ul className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {content.included.map((item, index) => (
            <li
              key={item.title}
              className='reveal flex flex-col gap-2.5 rounded-[1.125rem] border border-border bg-surface px-7 pt-7 pb-[1.875rem]'
              style={revealIndex(index + 1)}
            >
              <span className='font-code text-small leading-4 tracking-[0.06em] text-accent-text'>{number(index)}</span>
              <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
                {item.title}
              </h3>
              <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const Tools = ({ content }: { content: ServicePageContent }) => {
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();

  return (
    <section aria-labelledby={titleId} className='inner-section'>
      <div ref={ref} data-reveal className='flex flex-col gap-6'>
        <h2
          id={titleId}
          className='reveal m-0 font-code text-small leading-4 font-normal tracking-[0.06em] text-accent-text uppercase'
          style={revealIndex(0)}
        >
          {content.toolsLabel}
        </h2>
        <ul className='reveal flex flex-wrap gap-2.5' style={revealIndex(1)}>
          {content.tools.map(tool => (
            <li key={tool}>
              <Chip>{tool}</Chip>
            </li>
          ))}
        </ul>
        <p className='reveal m-0 text-label leading-[1.375rem] text-foreground-soft' style={revealIndex(2)}>
          {content.toolsNote}
        </p>
      </div>
    </section>
  );
};

/** Stages light up one by one as the section scrolls into view (like the landing's Proceso). */
const Stages = ({ content }: { content: ServicePageContent }) => {
  const { t } = useTranslation();
  const titleId = useId();
  const { ref, progress } = useScrollProgress<HTMLElement>();
  const names = t('processSection.stages', { returnObjects: true }) as Array<StageName>;
  const active = Math.max(1, Math.ceil(progress * content.stages.length));

  return (
    <section ref={ref} aria-labelledby={titleId} className='inner-section flex flex-col gap-8 lg:gap-10'>
      <h2
        id={titleId}
        className='m-0 font-code text-small leading-4 font-normal tracking-[0.06em] text-accent-text uppercase'
      >
        {t('servicePage.processLabel')}
      </h2>
      <ol className='grid gap-6 md:grid-cols-2 md:gap-x-4 md:gap-y-8 lg:grid-cols-4 lg:gap-4'>
        {content.stages.map((stage, index) => {
          const isActive = index < active;

          return (
            <li
              key={names[index].name}
              className={cn(
                'flex flex-col gap-2 border-t-2 pt-5 transition-colors duration-(--duration-slow)',
                isActive ? 'border-accent-ui' : 'border-border',
              )}
            >
              <p
                className={cn(
                  'm-0 font-code text-small leading-4 tracking-[0.06em] uppercase transition-colors duration-(--duration-slow)',
                  isActive ? 'text-accent-text' : 'text-foreground-soft',
                )}
              >
                {number(index)} · {stage.duration}
              </p>
              <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
                {names[index].name}
              </h3>
              <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{stage.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

const Related = ({ index, content }: { index: number; content: ServicePageContent }) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();
  const projects = t('projectsSection.items', { returnObjects: true }) as Array<ProjectItem>;
  const related = SERVICES[index].related.map(slug => projects.find(project => project.slug === slug));

  return (
    <section aria-labelledby={titleId} className='inner-section'>
      <div ref={ref} data-reveal className='flex flex-col gap-8 lg:gap-10'>
        <div className='reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between' style={revealIndex(0)}>
          <div className='flex flex-col gap-3'>
            <SectionLabel>{t('servicePage.relatedLabel')}</SectionLabel>
            <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0'>
              {content.relatedTitle}
            </Typography>
          </div>
          <Link to={getPath('projects', language)} className={buttonClasses('text', 'self-start md:self-auto')}>
            {t('servicePage.viewAll')}
            <span aria-hidden>→</span>
          </Link>
        </div>
        <div className='grid gap-8 md:grid-cols-2 md:gap-4'>
          {related.map(
            (project, cardIndex) =>
              project && (
                <div key={project.slug} className='reveal' style={revealIndex(cardIndex + 1)}>
                  <ProjectCard project={project} index={projects.indexOf(project)} size='related' />
                </div>
              ),
          )}
        </div>
      </div>
    </section>
  );
};

/** Página · Servicio (Figma 07 and 14; mobile and tablet in 15): one page per service, same template. */
const ServicePage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { slug } = useParams();
  const index = getServiceIndex(slug, language);

  if (index < 0) {
    return <NotFoundPage />;
  }

  const content = (t('servicePages', { returnObjects: true }) as Array<ServicePageContent>)[index];
  const path = getPath('service', language, { slug });
  const summary = (t('servicesSection.items', { returnObjects: true }) as Array<ServiceSummary>)[index];

  return (
    <>
      <Seo
        title={t('servicePage.metaTitle', { title: summary.title })}
        description={content.intro}
        image={`service-${SERVICES[index].slugs[language]}`}
        breadcrumb={[
          [t('nav.services'), getPath('services', language)],
          [summary.title, path],
        ]}
        entities={[serviceLd({ name: summary.title, description: content.intro, path, language })]}
      />

      <main>
        <Hero index={index} title={summary.title} content={content} />
        <Included content={content} />
        <Tools content={content} />
        <Stages content={content} />
        <Related index={index} content={content} />
        <FaqSection label={t('servicePage.faqLabel')} title={t('servicePage.faqTitle')} items={content.faq} />
        <PageCta title={content.ctaTitle} idea={content.ctaIdea} />
      </main>
    </>
  );
};

export default ServicePage;

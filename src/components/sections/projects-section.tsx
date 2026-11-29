import { Typography } from 'polpo/components';
import { useId, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { ProjectVisual, type ProjectKind } from './project-visual';

import { buttonClasses } from '@/components/ui/button-styles';
import { SectionLabel } from '@/components/ui/section-label';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/cn';
import { getPath } from '@/routes/paths';

type Filter = 'all' | 'web' | 'app' | 'ecommerce' | 'platform';

type ProjectItem = { slug: string; name: string; type: string; year: string; services: string };

/* Example projects: kind of thumbnail and the filters each one belongs to. */
const PROJECT_META: Record<string, { kind: ProjectKind; filters: Array<Filter> }> = {
  'tostadora-andina': { kind: 'web', filters: ['web', 'ecommerce'] },
  ruta: { kind: 'app', filters: ['app'] },
  atlas: { kind: 'platform', filters: ['platform'] },
};

const FILTERS: Array<Filter> = ['all', 'web', 'app', 'ecommerce', 'platform'];

type ProjectCardProps = { project: ProjectItem; index: number; isFeatured: boolean };

const ProjectCard = ({ project, index, isFeatured }: ProjectCardProps) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const meta = PROJECT_META[project.slug];
  const href = getPath('project', language, { slug: project.slug });

  return (
    <article
      className='project-card group relative flex flex-col gap-3.5 lg:gap-5'
      style={{ viewTransitionName: `project-${project.slug}` }}
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-[1.25rem] border border-border bg-surface transition-colors duration-(--duration-fast) group-hover:border-accent-ui group-focus-within:border-accent-ui',
          isFeatured
            ? 'aspect-[342/180] lg:aspect-auto lg:h-[32.5rem]'
            : 'aspect-[342/180] lg:aspect-auto lg:h-[13.0625rem]',
        )}
      >
        <ProjectVisual kind={meta?.kind ?? 'web'} seed={index} className='absolute inset-0' />
        <span className='absolute top-3.5 left-3.5 rounded-pill border border-border bg-background px-2.5 py-[5px] font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'>
          {t('projectsSection.exampleBadge')}
        </span>
        <span
          aria-hidden
          className='absolute right-4 bottom-4 hidden rounded-pill bg-accent-ui px-5 py-3 text-button leading-5 font-semibold text-on-accent opacity-0 transition-opacity duration-(--duration-fast) group-focus-within:opacity-100 group-hover:opacity-100 lg:block'
        >
          {t('projectsSection.viewCase')}&nbsp;&nbsp;→
        </span>
      </div>
      <div className='flex flex-col gap-2'>
        <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-accent-text uppercase'>
          {project.type} · {project.year}
        </p>
        <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
          <Link to={href} className='after:absolute after:inset-0 after:content-[""]'>
            {project.name}
          </Link>
        </h3>
        <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{project.services}</p>
      </div>
    </article>
  );
};

/** 02 · Proyectos: header with filters, featured project + two, and "Ver todos". */
export const ProjectsSection = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const ref = useReveal<HTMLDivElement>();
  const titleId = useId();
  const [filter, setFilter] = useState<Filter>('all');
  const items = t('projectsSection.items', { returnObjects: true }) as Array<ProjectItem>;
  const visible = items.filter(item => filter === 'all' || PROJECT_META[item.slug]?.filters.includes(filter));
  const [featured, ...rest] = visible;

  // Cards move to their new place with a view transition (300 ms); instant without support or with reduced motion.
  const changeFilter = (option: Filter) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reducedMotion) {
      setFilter(option);

      return;
    }

    document.documentElement.dataset.transition = 'projects';
    const transition = document.startViewTransition(() => flushSync(() => setFilter(option)));

    void transition.finished.finally(() => {
      delete document.documentElement.dataset.transition;
    });
  };

  return (
    <section
      id={t('projectsSection.id')}
      aria-labelledby={titleId}
      className='scroll-mt-24 px-(--page-gutter) pt-[4.5rem] pb-20 lg:px-24 lg:pt-[7.5rem] lg:pb-32'
    >
      <div ref={ref} data-reveal className='flex flex-col'>
        <div className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between'>
          <div className='reveal flex flex-col gap-4' style={revealIndex(0)}>
            <SectionLabel>{t('projectsSection.label')}</SectionLabel>
            <Typography variant='header1' as='h2' id={titleId} noPadding className='m-0 max-w-[15ch]'>
              {t('projectsSection.title')}
            </Typography>
            <Typography
              variant='body'
              as='p'
              noPadding
              className='m-0 text-foreground-soft lg:max-w-[38.75rem] lg:text-[length:var(--text-header4)] lg:leading-(--text-header4--line-height)'
            >
              <span className='lg:hidden'>{t('projectsSection.introShort')}</span>
              <span className='hidden lg:inline'>{t('projectsSection.intro')}</span>
            </Typography>
          </div>
          <ul
            aria-label={t('projectsSection.filtersLabel')}
            className='reveal -mx-(--page-gutter) flex gap-2 overflow-x-auto px-(--page-gutter) py-2 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0 lg:py-0'
            style={revealIndex(1)}
          >
            {FILTERS.map(option => (
              <li key={option} className='shrink-0'>
                <button
                  type='button'
                  aria-pressed={filter === option}
                  onClick={() => changeFilter(option)}
                  className={cn(
                    'touch-target flex rounded-pill border px-3 py-1.5 font-code text-small leading-4 whitespace-nowrap transition-colors duration-(--duration-fast)',
                    filter === option
                      ? 'border-accent-ui/70 bg-accent-ui/14 text-accent-text'
                      : 'border-border text-foreground-soft hover:text-foreground',
                  )}
                >
                  {t(`projectsSection.filters.${option}`)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className='mt-7 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,760fr)_minmax(0,472fr)] lg:gap-4'>
          {featured && (
            <div className='reveal' style={revealIndex(2)}>
              <ProjectCard project={featured} index={items.indexOf(featured)} isFeatured />
            </div>
          )}
          {rest.length > 0 && (
            <div className='reveal flex flex-col gap-8 lg:gap-9' style={revealIndex(3)}>
              {rest.map(project => (
                <ProjectCard key={project.slug} project={project} index={items.indexOf(project)} isFeatured={false} />
              ))}
            </div>
          )}
        </div>

        <div className='reveal mt-7 flex flex-col gap-4 lg:mt-14 lg:flex-row lg:items-center' style={revealIndex(4)}>
          <Link to={getPath('projects', language)} className={buttonClasses('secondary', 'w-full lg:w-auto')}>
            {t('projectsSection.viewAll')}
            <span aria-hidden>→</span>
          </Link>
          <p className='m-0 hidden text-label text-foreground-soft lg:block'>{t('projectsSection.note')}</p>
        </div>
      </div>
    </section>
  );
};

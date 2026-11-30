import { Typography } from 'polpo/components';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { ProjectCard } from './project-card';
import { ProjectFilters, useProjectFilter } from './project-filters';

import { buttonClasses } from '@/components/ui/button-styles';
import { SectionLabel } from '@/components/ui/section-label';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { getPath } from '@/routes/paths';

/** 02 · Proyectos: header with filters, featured project + two, and "Ver todos". */
export const ProjectsSection = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const ref = useReveal<HTMLDivElement>();
  const titleId = useId();
  const { filter, changeFilter, items, visible } = useProjectFilter();
  const [featured, ...rest] = visible;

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
          <ProjectFilters filter={filter} onChange={changeFilter} className='reveal' style={revealIndex(1)} />
        </div>

        <div className='mt-7 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,760fr)_minmax(0,472fr)] lg:gap-4'>
          {featured && (
            <div className='reveal' style={revealIndex(2)}>
              <ProjectCard project={featured} index={items.indexOf(featured)} size='featured' />
            </div>
          )}
          {rest.length > 0 && (
            <div className='reveal flex flex-col gap-8 lg:gap-9' style={revealIndex(3)}>
              {rest.map(project => (
                <ProjectCard key={project.slug} project={project} index={items.indexOf(project)} size='small' />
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

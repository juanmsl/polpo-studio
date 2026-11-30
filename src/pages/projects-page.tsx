import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { PageCta } from '@/components/inner/page-cta';
import { PageIntro } from '@/components/inner/page-intro';
import { ProjectCard } from '@/components/sections/project-card';
import { ProjectFilters, useProjectFilter } from '@/components/sections/project-filters';
import { buttonClasses } from '@/components/ui/button-styles';
import { SectionLabel } from '@/components/ui/section-label';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';

export const handle: RouteHandle = { routeId: 'projects' };

/** Dashed "Tu proyecto" card that closes the grid. */
const YourProject = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <div
      className='project-card flex flex-col items-start justify-center gap-4 rounded-[1.25rem] border border-dashed border-accent-ui/70 px-6 py-10 md:aspect-[620/400] md:px-10 lg:px-11'
      style={{ viewTransitionName: 'project-yours' }}
    >
      <SectionLabel>{t('projectsPage.yoursLabel')}</SectionLabel>
      <h2 className='m-0 max-w-[14ch] text-header2 leading-(--text-header2--line-height) font-semibold tracking-[-0.02em]'>
        {t('projectsPage.yoursTitle')}
      </h2>
      <p className='m-0 max-w-[30rem] text-label leading-[1.375rem] text-foreground-soft'>
        {t('projectsPage.yoursText')}
      </p>
      <Link to={getPath('contact', language)} className={buttonClasses('primary', 'mt-2')}>
        {t('servicePage.start')}
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
};

/** Página · Proyectos (Figma 07; mobile and tablet in 15): filters, every case and the "Tu proyecto" card. */
const ProjectsPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const ref = useReveal<HTMLDivElement>();
  const { filter, changeFilter, items, visible } = useProjectFilter();

  return (
    <>
      <Seo
        title={t('projectsPage.metaTitle')}
        description={t('projectsPage.intro')}
        breadcrumb={[[t('nav.projects'), getPath('projects', language)]]}
      />

      <main>
        <PageIntro label={t('projectsPage.label')} title={t('projectsPage.title')} intro={t('projectsPage.intro')}>
          <div className='reveal flex w-full items-center gap-4 pt-2' style={revealIndex(3)}>
            <ProjectFilters filter={filter} onChange={changeFilter} className='min-w-0' />
            <p
              aria-live='polite'
              className='m-0 hidden shrink-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase md:block'
            >
              {t('projectsPage.count', { count: visible.length })}
            </p>
          </div>
        </PageIntro>

        <div
          ref={ref}
          data-reveal
          className='grid gap-x-4 gap-y-10 px-(--page-gutter) pb-16 md:grid-cols-2 md:pb-20 lg:gap-y-12 lg:pb-24'
        >
          {visible.map((project, index) => (
            <div key={project.slug} className='reveal' style={revealIndex(index)}>
              <ProjectCard project={project} index={items.indexOf(project)} size='grid' />
            </div>
          ))}
          <div className='reveal' style={revealIndex(visible.length)}>
            <YourProject />
          </div>
        </div>

        <PageCta
          title={t('projectsPage.ctaTitle')}
          text={t('projectsPage.ctaText')}
          idea={t('hero.suggestions', { returnObjects: true })[0]}
        />
      </main>
    </>
  );
};

export default ProjectsPage;

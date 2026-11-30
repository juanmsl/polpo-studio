import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { ProjectVisual, type ProjectKind } from './project-visual';

import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/cn';
import { getPath } from '@/routes/paths';

export type ProjectItem = {
  slug: string;
  name: string;
  nameShort: string;
  type: string;
  year: string;
  services: string;
};

export type ProjectFilter = 'web' | 'app' | 'ecommerce' | 'platform';

/* Example projects: kind of thumbnail and the filters each one belongs to. */
export const PROJECT_META: Record<string, { kind: ProjectKind; filters: Array<ProjectFilter> }> = {
  'tostadora-andina': { kind: 'web', filters: ['web', 'ecommerce'] },
  ruta: { kind: 'app', filters: ['app'] },
  atlas: { kind: 'platform', filters: ['platform'] },
};

const VISUAL_SIZE = {
  featured: 'aspect-[342/180] lg:aspect-auto lg:h-[32.5rem]',
  small: 'aspect-[342/180] lg:aspect-auto lg:h-[13.0625rem]',
  related: 'aspect-[342/180] md:aspect-[620/340]',
};

type ProjectCardProps = {
  project: ProjectItem;
  /** Varies the thumbnail's ribbon. */
  index: number;
  /** featured / small: landing and Proyectos; related: two equal cards with the short name, without services. */
  size: keyof typeof VISUAL_SIZE;
};

/** Project card: thumbnail with "Caso de ejemplo" badge (and "Ver caso" on hover), type · year, name. */
export const ProjectCard = ({ project, index, size }: ProjectCardProps) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const meta = PROJECT_META[project.slug];
  const href = getPath('project', language, { slug: project.slug });
  const isRelated = size === 'related';

  return (
    <article
      className='project-card group relative flex flex-col gap-3.5 lg:gap-5'
      style={isRelated ? undefined : { viewTransitionName: `project-${project.slug}` }}
    >
      <div
        className={cn(
          'relative overflow-hidden rounded-[1.25rem] border border-border bg-surface transition-colors duration-(--duration-fast) group-hover:border-accent-ui group-focus-within:border-accent-ui',
          VISUAL_SIZE[size],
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
            {isRelated ? project.nameShort : project.name}
          </Link>
        </h3>
        {!isRelated && <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{project.services}</p>}
      </div>
    </article>
  );
};

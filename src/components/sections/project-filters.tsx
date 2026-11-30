import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { getProjectIndex, PROJECTS, type ProjectFilter } from '@/content/projects';
import { cn } from '@/lib/cn';

import type { ProjectItem } from './project-card';

export type Filter = 'all' | ProjectFilter;

const FILTERS: Array<Filter> = ['all', 'web', 'app', 'ecommerce', 'platform'];

/** Active filter and the matching projects. Cards move to their new place with a view transition (300 ms). */
export const useProjectFilter = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<Filter>('all');
  const items = t('projectsSection.items', { returnObjects: true }) as Array<ProjectItem>;
  const visible = items.filter(
    item => filter === 'all' || PROJECTS[getProjectIndex(item.slug)]?.filters.includes(filter),
  );

  // Instant without support or with reduced motion.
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

  return { filter, changeFilter, items, visible };
};

type ProjectFiltersProps = {
  filter: Filter;
  onChange: (filter: Filter) => void;
  className?: string;
  style?: React.CSSProperties;
};

/** Filter chips (Todos · Sitios web · Apps · E‑commerce · Plataformas); scroll sideways on small screens. */
export const ProjectFilters = ({ filter, onChange, className, style }: ProjectFiltersProps) => {
  const { t } = useTranslation();

  return (
    <ul
      aria-label={t('projectsSection.filtersLabel')}
      className={cn(
        '-mx-(--page-gutter) flex gap-2 overflow-x-auto px-(--page-gutter) py-2 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0 lg:py-0',
        className,
      )}
      style={style}
    >
      {FILTERS.map(option => (
        <li key={option} className='shrink-0'>
          <button
            type='button'
            aria-pressed={filter === option}
            onClick={() => onChange(option)}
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
  );
};

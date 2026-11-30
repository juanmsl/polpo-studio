/*
 * The example projects, in the order of projectsSection.items and casePages (texts live in the locales).
 * Slugs are the same in every language.
 */
export type ProjectFilter = 'web' | 'app' | 'ecommerce' | 'platform';

/* web / app / platform: thumbnails. store / detail / checkout / agenda / alerts: case page views. */
export type ProjectKind = 'web' | 'app' | 'platform' | 'store' | 'detail' | 'checkout' | 'agenda' | 'alerts';

type Project = {
  slug: string;
  /** Thumbnail wireframe. */
  kind: ProjectKind;
  filters: Array<ProjectFilter>;
  /** Case page: main view and the two views of "La solución". */
  views: { main: ProjectKind; solution: [ProjectKind, ProjectKind] };
};

export const PROJECTS: ReadonlyArray<Project> = [
  {
    slug: 'tostadora-andina',
    kind: 'web',
    filters: ['web', 'ecommerce'],
    views: { main: 'store', solution: ['detail', 'checkout'] },
  },
  { slug: 'ruta', kind: 'app', filters: ['app'], views: { main: 'app', solution: ['agenda', 'detail'] } },
  { slug: 'atlas', kind: 'platform', filters: ['platform'], views: { main: 'platform', solution: ['alerts', 'web'] } },
];

export const getProjectIndex = (slug: string | undefined) => PROJECTS.findIndex(project => project.slug === slug);

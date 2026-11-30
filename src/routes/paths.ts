import { generatePath } from 'react-router';

import { PROJECTS } from '../content/projects';
import { SERVICES } from '../content/services';

import type { Language } from '../i18n/config';

/*
 * Translated slugs per route. Paths are relative to the language prefix (/es, /en).
 * Add new pages here and in src/routes.ts; prerendering and the language switch read from this table.
 */
export const ROUTE_PATHS = {
  home: { es: '', en: '' },
  studio: { es: 'estudio', en: 'studio' },
  services: { es: 'servicios', en: 'services' },
  service: { es: 'servicios/:slug', en: 'services/:slug' },
  projects: { es: 'proyectos', en: 'projects' },
  project: { es: 'proyectos/:slug', en: 'projects/:slug' },
  contact: { es: 'contacto', en: 'contact' },
  privacy: { es: 'politica-de-datos', en: 'privacy-policy' },
  terms: { es: 'terminos', en: 'terms' },
} as const satisfies Record<string, Record<Language, string>>;

export type RouteId = keyof typeof ROUTE_PATHS;

/* Route modules (relative to src/). Routes without a module are not built yet and are not registered. */
export const ROUTE_FILES: Partial<Record<RouteId, string>> = {
  home: 'pages/home-page.tsx',
  studio: 'pages/studio-page.tsx',
  services: 'pages/services-page.tsx',
  service: 'pages/service-page.tsx',
  projects: 'pages/projects-page.tsx',
  project: 'pages/case-page.tsx',
  contact: 'pages/contact-page.tsx',
  privacy: 'pages/privacy-page.tsx',
  terms: 'pages/terms-page.tsx',
};

/* Landing section anchors, translated like the slugs. */
export const SECTION_IDS = {
  process: { es: 'proceso', en: 'process' },
} as const satisfies Record<string, Record<Language, string>>;

export type RouteHandle = {
  routeId: RouteId;
};

export const getPath = (routeId: RouteId, language: Language, params: Record<string, string | undefined> = {}) => {
  const path = ROUTE_PATHS[routeId][language];

  return generatePath(path ? `/${language}/${path}` : `/${language}`, params);
};

/* Values of the dynamic segment (:slug) per route and language, in the same order in every language. */
const PROJECT_SLUGS = PROJECTS.map(project => project.slug);

const ROUTE_SLUGS: Partial<Record<RouteId, Record<Language, Array<string>>>> = {
  project: { es: PROJECT_SLUGS, en: PROJECT_SLUGS },
  service: {
    es: SERVICES.map(service => service.slugs.es),
    en: SERVICES.map(service => service.slugs.en),
  },
};

/** Params of a route translated to another language (translated slugs keep their position in ROUTE_SLUGS). */
export const translateParams = (
  routeId: RouteId,
  params: Record<string, string | undefined>,
  from: Language,
  to: Language,
) => {
  const slugs = ROUTE_SLUGS[routeId];
  const index = slugs?.[from].indexOf(params.slug ?? '') ?? -1;

  return slugs && index >= 0 ? { ...params, slug: slugs[to][index] } : params;
};

/** Paths prerendered at build time: static routes plus every known slug of the dynamic ones. */
export const getStaticPaths = (language: Language) =>
  (Object.keys(ROUTE_PATHS) as Array<RouteId>)
    .filter(routeId => ROUTE_FILES[routeId])
    .flatMap(routeId => {
      if (!ROUTE_PATHS[routeId][language].includes(':')) {
        return [getPath(routeId, language)];
      }

      return (ROUTE_SLUGS[routeId]?.[language] ?? []).map(slug => getPath(routeId, language, { slug }));
    });

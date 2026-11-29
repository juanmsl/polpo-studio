import { generatePath } from 'react-router';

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
} as const satisfies Record<string, Record<Language, string>>;

export type RouteId = keyof typeof ROUTE_PATHS;

/* Route modules (relative to src/). Routes without a module are not built yet and are not registered. */
export const ROUTE_FILES: Partial<Record<RouteId, string>> = {
  home: 'pages/home-page.tsx',
  contact: 'pages/contact-page.tsx',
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

/** Paths without dynamic segments, prerendered at build time. */
export const getStaticPaths = (language: Language) =>
  (Object.keys(ROUTE_PATHS) as Array<RouteId>)
    .filter(routeId => ROUTE_FILES[routeId] && !ROUTE_PATHS[routeId][language].includes(':'))
    .map(routeId => getPath(routeId, language));

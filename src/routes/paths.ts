import { generatePath } from 'react-router';

import type { Language } from '@/i18n/config';

/*
 * Translated slugs per route. Paths are relative to the language prefix (/es, /en).
 * Add new pages here; the router and the language switch read from this table.
 */
export const ROUTE_PATHS = {
  home: { es: '', en: '' },
} as const satisfies Record<string, Record<Language, string>>;

export type RouteId = keyof typeof ROUTE_PATHS;

export type RouteHandle = {
  routeId: RouteId;
};

export const getPath = (routeId: RouteId, language: Language, params: Record<string, string | undefined> = {}) => {
  const path = ROUTE_PATHS[routeId][language];

  return generatePath(path ? `/${language}/${path}` : `/${language}`, params);
};

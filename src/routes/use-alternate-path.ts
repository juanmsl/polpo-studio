import { useMatches, useParams } from 'react-router';

import { getPath, type RouteHandle } from './paths';

import type { Language } from '@/i18n/config';

const isRouteHandle = (handle: unknown): handle is RouteHandle =>
  typeof handle === 'object' && handle !== null && 'routeId' in handle;

/** Returns the equivalent path of the current page in another language. */
export const useAlternatePath = (language: Language) => {
  const matches = useMatches();
  const params = useParams();
  const handle = matches.map(match => match.handle).findLast(isRouteHandle);

  return handle ? getPath(handle.routeId, language, params) : getPath('home', language);
};

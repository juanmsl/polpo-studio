import { useMatches } from 'react-router';

import type { RouteHandle } from './paths';

const isRouteHandle = (handle: unknown): handle is RouteHandle =>
  typeof handle === 'object' && handle !== null && 'routeId' in handle;

/** Route id of the current page (from its `handle` export), if any. */
export const useCurrentRoute = () =>
  useMatches()
    .map(match => match.handle)
    .findLast(isRouteHandle)?.routeId ?? null;

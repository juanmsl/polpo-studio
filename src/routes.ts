import { index, route, type RouteConfig } from '@react-router/dev/routes';

import { LANGUAGES, type Language } from './i18n/config';
import { ROUTE_PATHS, type RouteId } from './routes/paths';

const PAGE_FILES: Record<RouteId, string> = {
  home: 'pages/home-page.tsx',
};

const languageRoutes = (language: Language) =>
  route(`/${language}`, 'routes/language-layout.tsx', { id: `layout-${language}` }, [
    ...(Object.keys(ROUTE_PATHS) as Array<RouteId>).map(routeId => {
      const path = ROUTE_PATHS[routeId][language];
      const id = `${routeId}-${language}`;

      return path ? route(path, PAGE_FILES[routeId], { id }) : index(PAGE_FILES[routeId], { id });
    }),
    route('*', 'pages/not-found-page.tsx', { id: `not-found-${language}` }),
  ]);

export default [
  index('routes/root-redirect.tsx'),
  ...LANGUAGES.map(languageRoutes),
  route('*', 'routes/unprefixed-redirect.tsx'),
] satisfies RouteConfig;

import { index, route, type RouteConfig } from '@react-router/dev/routes';

import { LANGUAGES, type Language } from './i18n/config';
import { ROUTE_FILES, ROUTE_PATHS, type RouteId } from './routes/paths';

const languageRoutes = (language: Language) =>
  route(`/${language}`, 'routes/language-layout.tsx', { id: `layout-${language}` }, [
    ...(Object.keys(ROUTE_PATHS) as Array<RouteId>).flatMap(routeId => {
      const file = ROUTE_FILES[routeId];
      const path = ROUTE_PATHS[routeId][language];
      const id = `${routeId}-${language}`;

      if (!file) {
        return [];
      }

      return [path ? route(path, file, { id }) : index(file, { id })];
    }),
    route('*', 'pages/not-found-page.tsx', { id: `not-found-${language}` }),
  ]);

export default [
  index('routes/root-redirect.tsx'),
  ...LANGUAGES.map(languageRoutes),
  route('*', 'routes/unprefixed-redirect.tsx'),
] satisfies RouteConfig;

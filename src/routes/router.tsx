import { createBrowserRouter, redirect, type RouteObject } from 'react-router';

import { LanguageLayout } from './language-layout';
import { ROUTE_PATHS, type RouteHandle, type RouteId } from './paths';

import { i18n } from '@/i18n';
import { LANGUAGES, isLanguage, FALLBACK_LANGUAGE, type Language } from '@/i18n/config';
import { HomePage } from '@/pages/home-page';
import { NotFoundPage } from '@/pages/not-found-page';

const PAGES: Record<RouteId, React.ComponentType> = {
  home: HomePage,
};

const getDetectedLanguage = (): Language => {
  const detected = i18n.resolvedLanguage;

  return isLanguage(detected) ? detected : FALLBACK_LANGUAGE;
};

const buildLanguageRoutes = (language: Language): RouteObject => ({
  path: `/${language}`,
  element: <LanguageLayout />,
  loader: async () => {
    if (i18n.language !== language) {
      await i18n.changeLanguage(language);
    }

    return null;
  },
  children: [
    ...(Object.keys(ROUTE_PATHS) as Array<RouteId>).map(routeId => {
      const path = ROUTE_PATHS[routeId][language];
      const Page = PAGES[routeId];
      const handle: RouteHandle = { routeId };

      return path ? { path, handle, element: <Page /> } : { index: true, handle, element: <Page /> };
    }),
    { path: '*', element: <NotFoundPage /> },
  ],
});

export const router = createBrowserRouter([
  {
    path: '/',
    loader: () => redirect(`/${getDetectedLanguage()}`),
  },
  ...LANGUAGES.map(buildLanguageRoutes),
  {
    path: '*',
    loader: async () => {
      await i18n.changeLanguage(getDetectedLanguage());

      return null;
    },
    element: <NotFoundPage />,
  },
]);

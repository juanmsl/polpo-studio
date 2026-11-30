import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { isRouteErrorResponse, Outlet, useLocation, useRouteError } from 'react-router';

import { CookieNotice } from '../components/cookies/cookie-notice';
import { ServerError } from '../components/errors/server-error';
import { SiteFooter } from '../components/site-footer/site-footer';
import { SiteHeader } from '../components/site-header/site-header';
import { ThemeControls } from '../components/theme/theme-controls';
import { i18nInstances } from '../i18n';
import { getPathLanguage, LANGUAGE_STORAGE_KEY } from '../i18n/config';
import NotFoundPage from '../pages/not-found-page';

const LanguageLayout = () => {
  const { pathname } = useLocation();
  const language = getPathLanguage(pathname) ?? 'es';

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {}
  }, [language]);

  return (
    <I18nextProvider i18n={i18nInstances[language]}>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
      <ThemeControls />
      <CookieNotice />
    </I18nextProvider>
  );
};

export default LanguageLayout;

/** Errors inside a language: same header and theme controls; 404 responses show the 404 page, the rest the 500. */
export const ErrorBoundary = () => {
  const error = useRouteError();
  const { pathname } = useLocation();
  const language = getPathLanguage(pathname) ?? 'es';
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <I18nextProvider i18n={i18nInstances[language]}>
      <SiteHeader />
      {isNotFound ? <NotFoundPage /> : <ServerError />}
      <ThemeControls />
    </I18nextProvider>
  );
};

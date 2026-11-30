import jetbrainsMonoLatin from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url';
import '@fontsource-variable/jetbrains-mono/wght.css';
import soraLatin from '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2?url';
import '@fontsource-variable/sora/wght.css';
import { I18nextProvider } from 'react-i18next';
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';

import { ServerError } from './components/errors/server-error';
import { InitialLoader } from './components/loader/initial-loader';
import { LOADER_SCRIPT } from './components/loader/loader-script';
import { i18nInstances } from './i18n';
import { getPathLanguage } from './i18n/config';
import NotFoundPage from './pages/not-found-page';
import { SITE } from './seo/site';
import './styles/index.css';
import { THEME_SCRIPT } from './theme/theme-script';

import type { Route } from './+types/root';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const language = getPathLanguage(pathname) ?? 'es';
  const { t } = i18nInstances[language];

  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='color-scheme' content='light dark' suppressHydrationWarning />
        <meta name='theme-color' media='(prefers-color-scheme: light)' content={SITE.themeColor.light} />
        <meta name='theme-color' media='(prefers-color-scheme: dark)' content={SITE.themeColor.dark} />
        <meta name='application-name' content={SITE.name} />
        <meta name='apple-mobile-web-app-title' content={SITE.name} />
        <meta name='format-detection' content='telephone=no' />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LOADER_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        <InitialLoader preparing={t('loader.preparing')} ready={t('loader.ready')} />
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
};

/* Icons from Figma "08 · Marca y recursos" (public/), the web manifest, and the latin font files used above the fold. */
export const links: Route.LinksFunction = () => [
  { rel: 'preload', href: soraLatin, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'preload', href: jetbrainsMonoLatin, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/site.webmanifest' },
];

const App = () => <Outlet />;

export default App;

/* Shown while the SPA fallback (404.html) hydrates. */
export const HydrateFallback = () => null;

/** Errors outside the language layout (rare): the 500 page with the language of the URL. */
export const ErrorBoundary = ({ error }: Route.ErrorBoundaryProps) => {
  const { pathname } = useLocation();
  const language = getPathLanguage(pathname) ?? 'es';

  return (
    <I18nextProvider i18n={i18nInstances[language]}>
      {isRouteErrorResponse(error) && error.status === 404 ? <NotFoundPage /> : <ServerError />}
    </I18nextProvider>
  );
};

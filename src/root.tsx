import '@fontsource-variable/jetbrains-mono/wght.css';
import '@fontsource-variable/sora/wght.css';
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router';

import { getPathLanguage } from './i18n/config';
import './styles/index.css';

import type { Route } from './+types/root';

/*
 * Applies stored visitor preferences before first paint to avoid a flash of the wrong theme.
 * Keys: polpo:color-scheme ("light" | "dark"; absent = follow system), polpo:palette.
 */
const THEME_SCRIPT = `(function () {
  try {
    document.querySelector('meta[name="color-scheme"]').content = localStorage.getItem('polpo:color-scheme') || 'light dark';
    var palette = localStorage.getItem('polpo:palette');
    if (palette) document.documentElement.dataset.palette = palette;
  } catch (error) {}
})();`;

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  const language = getPathLanguage(pathname) ?? 'es';

  return (
    <html lang={language} suppressHydrationWarning>
      <head>
        <meta charSet='utf-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta name='color-scheme' content='light dark' suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
};

const App = () => <Outlet />;

export default App;

/* Shown while the SPA fallback (404.html) hydrates. */
export const HydrateFallback = () => null;

export const ErrorBoundary = ({ error }: Route.ErrorBoundaryProps) => {
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'Error';

  return (
    <main className='mx-auto grid min-h-dvh w-full max-w-content content-center px-(--page-gutter)'>
      <p>{message}</p>
    </main>
  );
};

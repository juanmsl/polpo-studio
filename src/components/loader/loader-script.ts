/** Event fired on window when the initial loader has finished (or was skipped). */
export const LOADER_DONE_EVENT = 'polpo:loader-done';

/*
 * Inline script: shows the initial loader on every full page load (not on client-side navigation),
 * before first paint. Without JavaScript the attribute is never set, so the loader never covers the page.
 */
export const LOADER_SCRIPT = 'document.documentElement.setAttribute("data-loader", "");';

export const isLoaderActive = () =>
  typeof document !== 'undefined' && document.documentElement.hasAttribute('data-loader');

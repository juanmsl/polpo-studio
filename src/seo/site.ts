import type { Language } from '../i18n/config';

/*
 * Site-wide SEO settings. Canonical URLs, language alternates, the sitemap and social images are built from `url`.
 * `indexable` stays false until the real content and the legal review are ready: every page then carries
 * <meta name="robots" content="noindex, nofollow">. Switch it to true to let search engines index the site.
 */
export const SITE = {
  url: 'https://polpo.studio',
  name: 'Polpo Studio',
  indexable: false,
  /** Open Graph locales (og:locale). */
  locales: { es: 'es_CO', en: 'en_US' } satisfies Record<Language, string>,
  /** Theme color of the browser UI, per color scheme (tokens: background). */
  themeColor: { light: '#f6f4fb', dark: '#07070a' },
} as const;

/** Absolute URL of a site path ("/es/servicios" → "https://polpo.studio/es/servicios"). */
export const absoluteUrl = (path: string) => new URL(path, SITE.url).href;

/** Social image (public/og) of a page, e.g. ogImage('service-diseno-web', 'es') → /og/og-service-diseno-web-es.jpg. */
export const ogImage = (name: string, language: Language) => `/og/og-${name}-${language}.jpg`;

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

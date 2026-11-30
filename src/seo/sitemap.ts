import { LANGUAGES } from '../i18n/config';
import { getStaticPaths } from '../routes/paths';

import { absoluteUrl, SITE } from './site';

/*
 * sitemap.xml and robots.txt, written into the build output by react-router.config.ts (buildEnd).
 * getStaticPaths returns the same pages in the same order for every language, so entries are paired by position.
 */
export const buildSitemap = (lastModified = new Date().toISOString().slice(0, 10)) => {
  const pathsByLanguage = LANGUAGES.map(language => getStaticPaths(language));
  const alternates = (index: number) =>
    [
      ...LANGUAGES.map(
        (language, languageIndex) =>
          `    <xhtml:link rel="alternate" hreflang="${language}" href="${absoluteUrl(pathsByLanguage[languageIndex][index])}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl('/')}"/>`,
    ].join('\n');

  const urls = pathsByLanguage.flatMap(paths =>
    paths.map(
      (path, index) =>
        `  <url>\n    <loc>${absoluteUrl(path)}</loc>\n    <lastmod>${lastModified}</lastmod>\n${alternates(index)}\n  </url>`,
    ),
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
};

/* Crawling stays allowed even while SITE.indexable is false: crawlers must read each page's noindex to honor it. */
export const buildRobots = () =>
  [
    'User-agent: *',
    'Allow: /',
    ...(SITE.indexable ? [] : ['# Pages carry <meta name="robots" content="noindex"> until the site goes live.']),
    '',
    `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
  ].join('\n');

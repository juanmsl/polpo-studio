import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { LANGUAGES } from './src/i18n/config';
import { getStaticPaths } from './src/routes/paths';
import { buildRobots, buildSitemap } from './src/seo/sitemap';

import type { Config } from '@react-router/dev/config';

const config: Config = {
  appDirectory: 'src',
  ssr: false,
  prerender: ['/', ...LANGUAGES.flatMap(getStaticPaths)],
  // sitemap.xml and robots.txt next to the prerendered pages.
  buildEnd: async ({ reactRouterConfig }) => {
    const client = join(reactRouterConfig.buildDirectory, 'client');

    await writeFile(join(client, 'sitemap.xml'), buildSitemap());
    await writeFile(join(client, 'robots.txt'), buildRobots());
  },
};

export default config;

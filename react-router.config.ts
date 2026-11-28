import { LANGUAGES } from './src/i18n/config';
import { getStaticPaths } from './src/routes/paths';

import type { Config } from '@react-router/dev/config';

export default {
  appDirectory: 'src',
  ssr: false,
  prerender: ['/', ...LANGUAGES.flatMap(getStaticPaths)],
} satisfies Config;

import { useParams } from 'react-router';

import { getPath, translateParams } from './paths';
import { useCurrentRoute } from './use-current-route';

import { useLanguage } from '@/hooks/use-language';

import type { Language } from '@/i18n/config';

/** Returns the equivalent path of the current page in another language. */
export const useAlternatePath = (language: Language) => {
  const routeId = useCurrentRoute();
  const params = useParams();
  const { language: current } = useLanguage();
  const route = routeId ?? 'home';

  return getPath(route, language, translateParams(route, params, current, language));
};

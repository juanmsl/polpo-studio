import { useParams } from 'react-router';

import { getPath } from './paths';
import { useCurrentRoute } from './use-current-route';

import type { Language } from '@/i18n/config';

/** Returns the equivalent path of the current page in another language. */
export const useAlternatePath = (language: Language) => {
  const routeId = useCurrentRoute();
  const params = useParams();

  return getPath(routeId ?? 'home', language, params);
};

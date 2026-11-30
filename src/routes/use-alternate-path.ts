import { useParams } from 'react-router';

import { getPath, translateParams } from './paths';
import { useCurrentRoute } from './use-current-route';

import { useLanguage } from '@/hooks/use-language';
import { LANGUAGES, type Language } from '@/i18n/config';

/** Equivalent path of the current page in every language. */
export const useAlternatePaths = (): Record<Language, string> => {
  const routeId = useCurrentRoute();
  const params = useParams();
  const { language: current } = useLanguage();
  const route = routeId ?? 'home';

  return Object.fromEntries(
    LANGUAGES.map(language => [language, getPath(route, language, translateParams(route, params, current, language))]),
  ) as Record<Language, string>;
};

/** Returns the equivalent path of the current page in another language. */
export const useAlternatePath = (language: Language) => useAlternatePaths()[language];

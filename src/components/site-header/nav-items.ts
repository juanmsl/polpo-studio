import { getPath, SECTION_IDS, type RouteId } from '@/routes/paths';

import type { Language } from '@/i18n/config';

export type NavItem = {
  key: 'studio' | 'services' | 'projects' | 'process' | 'contact';
  routeId: RouteId;
  getHref: (language: Language) => string;
};

export const NAV_ITEMS: Array<NavItem> = [
  { key: 'studio', routeId: 'studio', getHref: language => getPath('studio', language) },
  { key: 'services', routeId: 'services', getHref: language => getPath('services', language) },
  { key: 'projects', routeId: 'projects', getHref: language => getPath('projects', language) },
  {
    key: 'process',
    routeId: 'home',
    getHref: language => `${getPath('home', language)}#${SECTION_IDS.process[language]}`,
  },
  { key: 'contact', routeId: 'contact', getHref: language => getPath('contact', language) },
];

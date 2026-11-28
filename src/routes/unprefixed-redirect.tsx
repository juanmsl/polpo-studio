import { redirect } from 'react-router';

import { getPreferredLanguage } from '../i18n/config';

import type { Route } from './+types/unprefixed-redirect';

/* Paths without a language prefix (e.g. /servicios) move under the visitor's language. */
export const clientLoader = ({ request }: Route.ClientLoaderArgs) => {
  const { pathname, search, hash } = new URL(request.url);

  return redirect(`/${getPreferredLanguage()}${pathname}${search}${hash}`);
};

clientLoader.hydrate = true as const;

export const HydrateFallback = () => null;

const UnprefixedRedirect = () => null;

export default UnprefixedRedirect;

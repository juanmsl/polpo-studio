import { absoluteUrl, SITE } from './site';

import type { Language } from '@/i18n/config';

/*
 * JSON-LD (schema.org) for Google. The studio is a ProfessionalService referenced by @id from the other entities;
 * its contact data comes from the locales, so it updates with the real content.
 */
export type JsonLd = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

type OrganizationInput = {
  language: Language;
  description: string;
  email: string;
  telephone: string;
  locality: string;
  /** Profile URLs; only real ones (the networks are still to be defined). */
  sameAs?: Array<string>;
};

export const organizationLd = ({
  language,
  description,
  email,
  telephone,
  locality,
  sameAs = [],
}: OrganizationInput): JsonLd => ({
  '@type': 'ProfessionalService',
  '@id': ORGANIZATION_ID,
  name: SITE.name,
  url: absoluteUrl(`/${language}`),
  logo: absoluteUrl('/icon-512.png'),
  image: absoluteUrl(`/og/og-home-${language}.jpg`),
  description,
  email,
  telephone,
  address: { '@type': 'PostalAddress', addressLocality: locality, addressCountry: 'CO' },
  areaServed: 'Worldwide',
  knowsLanguage: ['es', 'en'],
  ...(sameAs.length > 0 ? { sameAs } : {}),
});

export const websiteLd = (language: Language): JsonLd => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE.name,
  url: absoluteUrl('/'),
  inLanguage: language,
  publisher: { '@id': ORGANIZATION_ID },
});

export const serviceLd = (input: { name: string; description: string; path: string; language: Language }): JsonLd => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(input.path)}#service`,
  name: input.name,
  serviceType: input.name,
  description: input.description,
  url: absoluteUrl(input.path),
  inLanguage: input.language,
  provider: { '@id': ORGANIZATION_ID },
  areaServed: 'Worldwide',
});

export const caseLd = (input: {
  name: string;
  description: string;
  path: string;
  image: string;
  language: Language;
}): JsonLd => ({
  '@type': 'CreativeWork',
  '@id': `${absoluteUrl(input.path)}#case`,
  name: input.name,
  description: input.description,
  url: absoluteUrl(input.path),
  image: absoluteUrl(input.image),
  inLanguage: input.language,
  creator: { '@id': ORGANIZATION_ID },
});

/** Breadcrumb from the home page to the current page: [[name, path], …]. */
export const breadcrumbLd = (items: Array<[string, string]>): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: absoluteUrl(path),
  })),
});

/** One JSON-LD document with every entity of the page. */
export const jsonLdGraph = (entities: Array<JsonLd>) => ({ '@context': 'https://schema.org', '@graph': entities });

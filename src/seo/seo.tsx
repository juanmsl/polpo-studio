import { useTranslation } from 'react-i18next';

import { absoluteUrl, OG_IMAGE_SIZE, ogImage, SITE } from './site';
import { breadcrumbLd, jsonLdGraph, organizationLd, websiteLd, type JsonLd } from './structured-data';

import { useLanguage } from '@/hooks/use-language';
import { LANGUAGES } from '@/i18n/config';
import { useAlternatePaths } from '@/routes/use-alternate-path';

type SeoProps = {
  title: string;
  description: string;
  /** Social image name in public/og without prefix and language, e.g. "home", "service-diseno-web". */
  image?: string;
  type?: 'website' | 'article';
  /** Pages between home and this one, plus this one: [[name, path], …]. Omit on the home page. */
  breadcrumb?: Array<[string, string]>;
  /** Page entities for JSON-LD (the studio and the website are always included). */
  entities?: Array<JsonLd>;
  /** Error pages: never indexed and without canonical or alternates. */
  noindex?: boolean;
};

/**
 * Head metadata of a page: title, description, canonical, language alternates, Open Graph, Twitter card,
 * robots and JSON-LD. React hoists <title>, <meta> and <link> into <head>.
 */
export const Seo = ({
  title,
  description,
  image = 'generic',
  type = 'website',
  breadcrumb,
  entities = [],
  noindex,
}: SeoProps) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const alternates = useAlternatePaths();
  const canonical = alternates[language];
  const imageUrl = absoluteUrl(ogImage(image, language));
  const robots = noindex || !SITE.indexable ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  const graph = jsonLdGraph([
    organizationLd({
      language,
      description: t('meta.description'),
      email: t('contactSection.direct.email'),
      telephone: t('contactSection.direct.whatsapp'),
      locality: 'Bogotá',
    }),
    websiteLd(language),
    ...(breadcrumb ? [breadcrumbLd([[t('meta.breadcrumbHome'), `/${language}`], ...breadcrumb])] : []),
    ...entities,
  ]);

  return (
    <>
      <title>{title}</title>
      <meta name='description' content={description} />
      <meta name='robots' content={robots} />

      {!noindex && (
        <>
          <link rel='canonical' href={absoluteUrl(canonical)} />
          {LANGUAGES.map(code => (
            <link key={code} rel='alternate' hrefLang={code} href={absoluteUrl(alternates[code])} />
          ))}
          <link rel='alternate' hrefLang='x-default' href={absoluteUrl('/')} />
        </>
      )}

      <meta property='og:type' content={type} />
      <meta property='og:site_name' content={SITE.name} />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:url' content={absoluteUrl(canonical)} />
      <meta property='og:locale' content={SITE.locales[language]} />
      {LANGUAGES.filter(code => code !== language).map(code => (
        <meta key={code} property='og:locale:alternate' content={SITE.locales[code]} />
      ))}
      <meta property='og:image' content={imageUrl} />
      <meta property='og:image:type' content='image/jpeg' />
      <meta property='og:image:width' content={String(OG_IMAGE_SIZE.width)} />
      <meta property='og:image:height' content={String(OG_IMAGE_SIZE.height)} />
      <meta property='og:image:alt' content={title} />
      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:title' content={title} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={imageUrl} />
      <meta name='twitter:image:alt' content={title} />

      {!noindex && <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />}
    </>
  );
};

import { useTranslation } from 'react-i18next';

import { LegalPage } from '@/components/inner/legal-page';
import { useLanguage } from '@/hooks/use-language';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';

export const handle: RouteHandle = { routeId: 'terms' };

type Section = { title: string; text: string };

/** Página · Términos (Figma 07). Reference text: a lawyer must review it before publishing. */
const TermsPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const sections = t('legal.terms.sections', { returnObjects: true }) as Array<Section>;

  return (
    <>
      <Seo
        title={t('legal.terms.metaTitle')}
        description={t('legal.terms.description')}
        breadcrumb={[[t('legal.footerTerms'), getPath('terms', language)]]}
      />

      <LegalPage title={t('legal.terms.title')} sections={sections} />
    </>
  );
};

export default TermsPage;

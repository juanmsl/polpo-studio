import { useTranslation } from 'react-i18next';

import { LegalPage } from '@/components/inner/legal-page';

import type { RouteHandle } from '@/routes/paths';

export const handle: RouteHandle = { routeId: 'terms' };

type Section = { title: string; text: string };

/** Página · Términos (Figma 07). Reference text: a lawyer must review it before publishing. */
const TermsPage = () => {
  const { t } = useTranslation();
  const sections = t('legal.terms.sections', { returnObjects: true }) as Array<Section>;

  return (
    <>
      <title>{t('legal.terms.metaTitle')}</title>
      <meta name='description' content={t('legal.terms.description')} />

      <LegalPage title={t('legal.terms.title')} sections={sections} />
    </>
  );
};

export default TermsPage;

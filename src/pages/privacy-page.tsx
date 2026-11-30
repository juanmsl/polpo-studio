import { useTranslation } from 'react-i18next';

import { LegalPage } from '@/components/inner/legal-page';
import { useLanguage } from '@/hooks/use-language';
import { openCookiePreferences } from '@/lib/cookie-consent';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';

export const handle: RouteHandle = { routeId: 'privacy' };

type Section = { title: string; text: string };

/** Página · Política de datos (Figma 07). Reference text: a lawyer must review it before publishing. */
const PrivacyPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const sections = t('legal.privacy.sections', { returnObjects: true }) as Array<Section>;

  return (
    <>
      <Seo
        title={t('legal.privacy.metaTitle')}
        description={t('legal.privacy.description')}
        breadcrumb={[[t('legal.footerPrivacy'), getPath('privacy', language)]]}
      />

      <LegalPage
        title={t('legal.privacy.title')}
        sections={sections}
        extras={{
          5: (
            <button
              type='button'
              onClick={openCookiePreferences}
              className='touch-target self-start font-code text-small leading-4 tracking-[0.06em] text-accent-text underline-offset-4 hover:underline'
            >
              {t('legal.cookieSettings')}
            </button>
          ),
        }}
      />
    </>
  );
};

export default PrivacyPage;

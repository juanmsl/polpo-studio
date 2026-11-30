import { useTranslation } from 'react-i18next';

import { ContactSection } from '@/components/sections/contact-section';
import { useLanguage } from '@/hooks/use-language';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';

export const handle: RouteHandle = { routeId: 'contact' };

/** Página · Contacto (Figma page 07): the contact block with intro and next steps. */
const ContactPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <>
      <Seo
        title={t('contactSection.pageTitle')}
        description={t('contactSection.pageDescription')}
        breadcrumb={[[t('nav.contact'), getPath('contact', language)]]}
      />

      <main>
        <ContactSection variant='page' />
      </main>
    </>
  );
};

export default ContactPage;

import { useTranslation } from 'react-i18next';

import { ContactSection } from '@/components/sections/contact-section';

import type { RouteHandle } from '@/routes/paths';

export const handle: RouteHandle = { routeId: 'contact' };

/** Página · Contacto (Figma page 07): the contact block with intro and next steps. */
const ContactPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <title>{t('contactSection.pageTitle')}</title>
      <meta name='description' content={t('contactSection.pageDescription')} />

      <main>
        <ContactSection variant='page' />
      </main>
    </>
  );
};

export default ContactPage;

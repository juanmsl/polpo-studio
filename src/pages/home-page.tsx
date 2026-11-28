import { useTranslation } from 'react-i18next';

import { HeroBanner } from '@/components/hero/hero-banner';
import { ServicesSection } from '@/components/sections/services-section';

import type { RouteHandle } from '@/routes/paths';

export const handle: RouteHandle = { routeId: 'home' };

/* Landing. Sections are added one by one . */
const HomePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <title>{t('meta.title')}</title>
      <meta name='description' content={t('meta.description')} />

      <main>
        <HeroBanner />
        <ServicesSection />
      </main>
    </>
  );
};

export default HomePage;

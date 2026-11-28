import { useTranslation } from 'react-i18next';

import { HeroBanner } from '@/components/hero/hero-banner';
import { ProcessSection } from '@/components/sections/process-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ServicesSection } from '@/components/sections/services-section';
import { StudioSection } from '@/components/sections/studio-section';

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
        <ProjectsSection />
        <ProcessSection />
        <StudioSection />
      </main>
    </>
  );
};

export default HomePage;

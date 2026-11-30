import { useTranslation } from 'react-i18next';

import { HeroBanner } from '@/components/hero/hero-banner';
import { ContactSection } from '@/components/sections/contact-section';
import { ProcessSection } from '@/components/sections/process-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ServicesSection } from '@/components/sections/services-section';
import { StudioSection } from '@/components/sections/studio-section';
import { Seo } from '@/seo/seo';

import type { RouteHandle } from '@/routes/paths';

export const handle: RouteHandle = { routeId: 'home' };

/* Landing. Sections are added one by one . */
const HomePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Seo title={t('meta.title')} description={t('meta.description')} image='home' />

      <main>
        <HeroBanner />
        <ServicesSection />
        <ProjectsSection />
        <ProcessSection />
        <StudioSection />
        <ContactSection />
      </main>
    </>
  );
};

export default HomePage;

import { Typography } from 'polpo/components';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { PageCta } from '@/components/inner/page-cta';
import { PageIntro } from '@/components/inner/page-intro';
import { Ribbon } from '@/components/lines/ribbon';
import { buttonClasses } from '@/components/ui/button-styles';
import { Chip } from '@/components/ui/chip';
import { SectionLabel } from '@/components/ui/section-label';
import { COMBOS, PACKAGE_PARAM, SERVICES } from '@/content/services';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { getPath, type RouteHandle } from '@/routes/paths';
import { Seo } from '@/seo/seo';

export const handle: RouteHandle = { routeId: 'services' };

type ServiceSummary = { title: string; tags: Array<string> };
type Combo = { title: string; description: string };

/* The two landing tags each card shows (as in the design). */
const CARD_TAGS = [
  [0, 2],
  [0, 2],
  [0, 1],
  [0, 1],
  [0, 1],
  [0, 1],
  [0, 1],
  [0, 2],
];

const number = (index: number) => String(index + 1).padStart(2, '0');

const ServiceGrid = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const ref = useReveal<HTMLUListElement>();
  const items = t('servicesSection.items', { returnObjects: true }) as Array<ServiceSummary>;
  const descriptions = t('servicesPage.descriptions', { returnObjects: true });

  return (
    <ul
      ref={ref}
      data-reveal
      aria-label={t('servicesPage.label')}
      className='grid items-start gap-4 px-(--page-gutter) pb-16 md:grid-cols-2 md:pb-20 lg:pb-24'
    >
      {items.map((item, index) => (
        <li
          key={SERVICES[index].slugs.es}
          className='group reveal relative flex flex-col items-start gap-3.5 overflow-hidden rounded-[1.25rem] border border-border bg-surface px-6 pt-6 pb-7 transition-colors duration-(--duration-fast) focus-within:border-accent-ui hover:border-accent-ui lg:px-8 lg:pt-7 lg:pb-8'
          style={revealIndex(index)}
        >
          <Ribbon
            seed={index}
            lines={36}
            span={0.45}
            className='absolute top-2 right-0 h-[4.125rem] w-[7.5rem] opacity-75 lg:right-4 lg:h-[7.5rem] lg:w-[13.75rem]'
          />
          <span className='font-code text-small leading-4 tracking-[0.06em] text-accent-text'>{number(index)}</span>
          <h2 className='m-0 max-w-[60%] text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em] lg:max-w-[23.75rem]'>
            {item.title}
          </h2>
          <p className='m-0 text-body leading-(--text-body--line-height) text-foreground-soft'>{descriptions[index]}</p>
          <ul className='flex flex-wrap gap-2'>
            {CARD_TAGS[index]
              .map(tagIndex => item.tags[tagIndex])
              .map(tag => (
                <li key={tag}>
                  <Chip>{tag}</Chip>
                </li>
              ))}
          </ul>
          <Link
            to={getPath('service', language, { slug: SERVICES[index].slugs[language] })}
            className='inline-flex items-center gap-2.5 py-[0.9375rem] text-button leading-5 font-semibold after:absolute after:inset-0 after:content-[""] group-hover:text-accent-text'
          >
            {t('servicesSection.viewService')}
            <span aria-hidden>→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

const Combos = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();
  const combos = t('servicesPage.combos', { returnObjects: true }) as Array<Combo>;
  const shortNames = t('servicesPage.shortNames', { returnObjects: true });

  return (
    <section aria-labelledby={titleId} className='inner-section'>
      <div ref={ref} data-reveal className='flex flex-col gap-8 lg:gap-10'>
        <div className='reveal flex flex-col gap-4 lg:gap-10' style={revealIndex(0)}>
          <SectionLabel>{t('servicesPage.combosLabel')}</SectionLabel>
          <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0 text-balance'>
            {t('servicesPage.combosTitle')}
          </Typography>
        </div>
        <ul className='grid gap-4 lg:grid-cols-3'>
          {combos.map((combo, comboIndex) => (
            <li
              key={combo.title}
              className='reveal flex flex-col gap-3.5 rounded-[1.125rem] border border-border bg-surface px-7 pt-7 pb-[1.875rem]'
              style={revealIndex(comboIndex + 1)}
            >
              <h3 className='m-0 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'>
                {combo.title}
              </h3>
              <p className='m-0 text-label leading-[1.375rem] text-foreground-soft'>{combo.description}</p>
              <ul className='flex flex-col gap-1.5 pt-1.5'>
                {COMBOS[comboIndex].services.map(serviceIndex => (
                  <li key={serviceIndex}>
                    <Link
                      to={getPath('service', language, { slug: SERVICES[serviceIndex].slugs[language] })}
                      className='font-code text-small leading-4 tracking-[0.06em] underline-offset-2 transition-colors duration-(--duration-fast) hover:text-accent-2-text hover:underline focus-visible:text-accent-2-text focus-visible:underline'
                    >
                      → {number(serviceIndex)} {shortNames[serviceIndex]}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={`${getPath('contact', language)}?${new URLSearchParams({ [PACKAGE_PARAM[language]]: COMBOS[comboIndex].slugs[language] })}`}
                className={buttonClasses('text', 'self-start')}
              >
                {t('servicesPage.startPackage')}
                <span aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

/** Página · Servicios (Figma 07; mobile and tablet in 15): the 8 services as cards and frequent combinations. */
const ServicesPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  return (
    <>
      <Seo
        title={t('servicesPage.metaTitle')}
        description={t('servicesPage.intro')}
        breadcrumb={[[t('nav.services'), getPath('services', language)]]}
      />

      <main>
        <PageIntro label={t('servicesPage.label')} title={t('servicesPage.title')} intro={t('servicesPage.intro')} />
        <ServiceGrid />
        <Combos />
        <PageCta
          title={t('servicesPage.ctaTitle')}
          text={t('servicesPage.ctaText')}
          idea={t('hero.suggestions', { returnObjects: true })[0]}
        />
      </main>
    </>
  );
};

export default ServicesPage;

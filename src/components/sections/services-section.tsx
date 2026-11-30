import { Typography } from 'polpo/components';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { LiveRibbon } from '@/components/lines/live-ribbon';
import { StrandsBand } from '@/components/lines/strands-band';
import { buttonClasses } from '@/components/ui/button-styles';
import { Chip } from '@/components/ui/chip';
import { SectionLabel } from '@/components/ui/section-label';
import { SERVICES } from '@/content/services';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/cn';
import { getPath } from '@/routes/paths';

type ServiceItem = {
  title: string;
  titleShort: string;
  description: string;
  tags: Array<string>;
  projects: string;
};

/** 01 · Servicios: strands band, header and the 8-service accordion. */
export const ServicesSection = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const listRef = useReveal<HTMLOListElement>();
  const headerRef = useReveal<HTMLDivElement>();
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = t('servicesSection.items', { returnObjects: true }) as Array<ServiceItem>;
  const titleId = `${baseId}-title`;

  const onPointerEnter = (index: number) => (event: React.PointerEvent) => {
    if (event.pointerType === 'mouse') {
      setOpenIndex(index);
    }
  };

  return (
    <section id={t('servicesSection.id')} aria-labelledby={titleId} className='scroll-mt-24'>
      <StrandsBand className='hidden md:block' />

      <div className='px-(--page-gutter) pt-[4.5rem] pb-20 md:pt-10 lg:px-24 lg:pb-32'>
        <div
          ref={headerRef}
          data-reveal
          className='flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-7'
        >
          <div className='reveal flex flex-col gap-4' style={revealIndex(0)}>
            <SectionLabel>{t('servicesSection.label')}</SectionLabel>
            <Typography variant='header1' as='h2' id={titleId} noPadding className='m-0 max-w-[20ch] text-balance'>
              {t('servicesSection.title')}
            </Typography>
          </div>
          <div className='reveal flex flex-col items-start gap-5 lg:max-w-[25rem]' style={revealIndex(1)}>
            <Typography
              variant='body'
              as='p'
              noPadding
              className='m-0 text-foreground-soft lg:text-[length:var(--text-header4)] lg:leading-(--text-header4--line-height)'
            >
              <span className='lg:hidden'>{t('servicesSection.introShort')}</span>
              <span className='hidden lg:inline'>{t('servicesSection.intro')}</span>
            </Typography>
            <Link to={getPath('contact', language)} className={buttonClasses('text', 'hidden lg:inline-flex')}>
              {t('servicesSection.talk')}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <ol ref={listRef} data-reveal onPointerLeave={() => setOpenIndex(null)} className='mt-7 flex flex-col lg:mt-14'>
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const isDimmed = openIndex !== null && !isOpen;
            const number = String(index + 1).padStart(2, '0');
            const panelId = `${baseId}-panel-${index}`;
            const serviceHref = getPath('service', language, { slug: SERVICES[index].slugs[language] });

            return (
              <li
                key={SERVICES[index].slugs.es}
                onPointerEnter={onPointerEnter(index)}
                className={cn(
                  'service-row reveal border',
                  isDimmed && 'lg:opacity-45',
                  isOpen
                    ? 'rounded-[1.25rem] border-accent-ui bg-surface px-5 pt-5 pb-[1.375rem] lg:rounded-xl lg:px-8 lg:pt-8 lg:pb-9'
                    : 'rounded-none border-transparent border-t-border bg-transparent px-0 py-0 lg:px-2',
                )}
                style={revealIndex(index)}
              >
                <div className='flex items-center gap-2.5 lg:gap-6'>
                  <h3 className='m-0 flex-1'>
                    <button
                      type='button'
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className={cn(
                        'service-row-button flex w-full items-center gap-3 text-left lg:gap-6',
                        isOpen ? 'py-0' : 'py-[1.125rem] lg:py-[1.625rem]',
                      )}
                    >
                      <span
                        className={cn(
                          'shrink-0 font-code text-small tracking-[0.06em] lg:w-12',
                          isOpen ? 'text-accent-text' : 'text-foreground-soft lg:w-14',
                        )}
                      >
                        {number}
                      </span>
                      <span
                        className={cn(
                          'service-row-title flex-1 font-semibold',
                          isOpen
                            ? 'text-header3 leading-(--text-header3--line-height) tracking-[-0.005em] lg:text-header2 lg:leading-(--text-header2--line-height) lg:tracking-[-0.02em]'
                            : 'text-header3 leading-(--text-header3--line-height) tracking-[-0.005em] lg:tracking-[-0.01em]',
                        )}
                      >
                        <span className='lg:hidden'>{item.titleShort}</span>
                        <span className='hidden lg:inline'>{item.title}</span>
                      </span>
                      {!isOpen && (
                        <span className='hidden font-code text-small tracking-[0.06em] whitespace-pre text-foreground-soft lg:inline'>
                          {item.tags.join('  ·  ')}
                        </span>
                      )}
                      <span
                        aria-hidden
                        className={cn(
                          'text-header3 font-semibold lg:hidden',
                          isOpen ? 'text-accent-text' : 'text-foreground-soft',
                        )}
                      >
                        {isOpen ? '–' : '+'}
                      </span>
                    </button>
                  </h3>
                  <Link
                    to={serviceHref}
                    aria-label={`${t('servicesSection.viewService')}: ${item.title}`}
                    className={cn(
                      'hidden shrink-0 items-center justify-center rounded-pill text-button font-semibold transition-colors duration-(--duration-fast) lg:flex',
                      isOpen
                        ? 'size-13 bg-accent-ui text-on-accent hover:bg-accent-2'
                        : 'size-11 border border-border text-foreground hover:border-foreground/40',
                    )}
                  >
                    <span aria-hidden>→</span>
                  </Link>
                </div>

                <div
                  id={panelId}
                  inert={!isOpen}
                  aria-hidden={!isOpen}
                  data-open={isOpen}
                  className='service-panel grid'
                >
                  <div className='min-h-0 overflow-hidden'>
                    <div className='mt-4 flex flex-col gap-4 lg:mt-7 lg:flex-row lg:items-end lg:gap-12'>
                      {isOpen ? (
                        <LiveRibbon
                          seed={index}
                          className='order-first h-20 w-full lg:order-last lg:h-[11.875rem] lg:w-[40rem] lg:shrink'
                        />
                      ) : (
                        <div className='order-first h-20 w-full lg:order-last lg:h-[11.875rem] lg:w-[40rem] lg:shrink' />
                      )}
                      <div className='flex flex-col gap-4 lg:w-[33.5rem] lg:shrink-0 lg:gap-5 lg:pl-[4.5rem]'>
                        <Typography
                          variant='body'
                          as='p'
                          noPadding
                          className='m-0 text-foreground-soft lg:max-w-[27.5rem] lg:text-[length:var(--text-header4)] lg:leading-(--text-header4--line-height)'
                        >
                          {item.description}
                        </Typography>
                        <ul className='flex flex-wrap gap-1.5 lg:gap-2'>
                          {item.tags.map((tag, tagIndex) => (
                            <li key={tag}>
                              <Chip isActive={tagIndex === 0}>{tag}</Chip>
                            </li>
                          ))}
                        </ul>
                        <div className='flex flex-col gap-4 lg:flex-row lg:items-center'>
                          <Link to={serviceHref} className={buttonClasses('primary', 'w-full lg:w-auto')}>
                            {t('servicesSection.viewService')}
                            <span aria-hidden>→</span>
                          </Link>
                          <Link
                            to={getPath('projects', language)}
                            className={buttonClasses('text', 'hidden lg:inline-flex')}
                          >
                            {item.projects}
                            <span aria-hidden>→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className='mt-7 flex flex-col gap-4 lg:mt-14 lg:flex-row lg:items-center'>
          <Typography variant='body' as='p' noPadding className='m-0 hidden text-foreground-soft lg:block'>
            {t('servicesSection.closing')}
          </Typography>
          <Link
            to={`${getPath('home', language)}#${t('hero.anchor')}`}
            className={buttonClasses('secondary', 'w-full lg:w-auto')}
          >
            {t('servicesSection.closingCta')}
          </Link>
        </div>
      </div>
    </section>
  );
};

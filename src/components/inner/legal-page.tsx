import { Typography } from 'polpo/components';
import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { SectionLabel } from '@/components/ui/section-label';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/cn';

type Section = { title: string; text: string };

type LegalPageProps = {
  title: string;
  sections: Array<Section>;
  /** Extra content after a section's text, by index (e.g. the cookie preferences button). */
  extras?: Partial<Record<number, React.ReactNode>>;
};

const number = (index: number) => String(index + 1).padStart(2, '0');

/** Marks the section whose heading was last scrolled past the top third of the viewport. */
const useActiveSection = (ids: Array<string>) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const elements = ids.map(id => document.getElementById(id)).filter(element => element !== null);
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(elements.indexOf(entry.target as HTMLElement));
          }
        });
      },
      { rootMargin: '0px 0px -66% 0px' },
    );

    elements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, [ids]);

  return active;
};

/**
 * Política de datos / Términos (Figma 07): header with the "reference text" warning, an index that stays
 * fixed while scrolling (desktop) and the numbered sections. Mobile and tablet: one column.
 */
export const LegalPage = ({ title, sections, extras = {} }: LegalPageProps) => {
  const { t } = useTranslation();
  const baseId = useId();
  const ref = useReveal<HTMLDivElement>();
  const [ids] = useState(() => sections.map((_, index) => `${baseId}-${index + 1}`));
  const active = useActiveSection(ids);

  return (
    <main>
      <div
        ref={ref}
        data-reveal
        className='flex flex-col items-start gap-5 px-(--page-gutter) pt-28 pb-10 md:pt-36 md:pb-12 lg:pt-40 lg:pb-14'
      >
        <div className='reveal' style={revealIndex(0)}>
          <SectionLabel>{t('legal.label')}</SectionLabel>
        </div>
        <Typography variant='header1' as='h1' noPadding className='reveal m-0 max-w-[56.25rem]' style={revealIndex(1)}>
          {title}
        </Typography>
        <p
          className='reveal m-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'
          style={revealIndex(2)}
        >
          {t('legal.updated')}
        </p>
        <p
          role='note'
          className='reveal m-0 rounded-[0.625rem] border border-accent-ui/70 bg-accent-ui/14 px-4 py-2.5 text-label leading-[1.375rem]'
          style={revealIndex(3)}
        >
          {t('legal.notice')}
        </p>
      </div>

      <div className='flex gap-20 px-(--page-gutter) pb-16 md:pb-20 lg:pb-24'>
        <nav aria-label={t('legal.tocLabel')} className='hidden w-[18.75rem] shrink-0 lg:block'>
          <div className='sticky top-32 flex flex-col gap-3 pt-6'>
            <p className='m-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'>
              {t('legal.tocLabel')}
            </p>
            <ol className='flex flex-col gap-3'>
              {sections.map((section, index) => (
                <li key={section.title}>
                  <a
                    href={`#${ids[index]}`}
                    aria-current={active === index ? 'true' : undefined}
                    className={cn(
                      'text-label leading-[1.375rem] whitespace-pre transition-colors duration-(--duration-fast) hover:text-foreground',
                      active === index ? 'text-accent-text' : 'text-foreground-soft',
                    )}
                  >
                    {`${number(index)}  ${section.title}`}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className='flex max-w-[47.5rem] flex-col gap-10 pt-6'>
          {sections.map((section, index) => (
            <section key={section.title} aria-labelledby={ids[index]} className='flex flex-col gap-3'>
              <h2
                id={ids[index]}
                className='m-0 scroll-mt-32 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em]'
              >
                {number(index)} — {section.title}
              </h2>
              <p className='m-0 text-body leading-(--text-body--line-height) text-foreground-soft'>{section.text}</p>
              {extras[index]}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

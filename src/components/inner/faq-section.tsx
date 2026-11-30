import { Typography } from 'polpo/components';
import { useId } from 'react';

import { SectionLabel } from '@/components/ui/section-label';
import { revealIndex, useReveal } from '@/hooks/use-reveal';

type FaqItem = { question: string; answer: string };

type FaqSectionProps = {
  label: string;
  title: string;
  items: Array<FaqItem>;
};

/**
 * "Preguntas frecuentes": title on the left (on top in mobile and tablet) and an accordion of native
 * <details>; the first one starts open. Several can be open at once.
 */
export const FaqSection = ({ label, title, items }: FaqSectionProps) => {
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();

  return (
    <section aria-labelledby={titleId} className='inner-section'>
      <div ref={ref} data-reveal className='flex flex-col gap-8 lg:flex-row lg:gap-16'>
        <div className='reveal flex flex-col gap-3 lg:w-[23.75rem] lg:shrink-0' style={revealIndex(0)}>
          <SectionLabel>{label}</SectionLabel>
          <Typography variant='header2' as='h2' id={titleId} noPadding className='m-0 max-w-[14ch]'>
            {title}
          </Typography>
        </div>
        <div className='reveal flex-1' style={revealIndex(1)}>
          {items.map((item, index) => (
            <details key={item.question} open={index === 0} className='faq-item border-t border-border'>
              <summary className='flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-header3 leading-(--text-header3--line-height) font-semibold tracking-[-0.01em] [&::-webkit-details-marker]:hidden'>
                {item.question}
                <span aria-hidden className='faq-marker shrink-0 text-foreground-soft' />
              </summary>
              <p className='m-0 max-w-[40rem] pb-6 text-body leading-(--text-body--line-height) text-foreground-soft'>
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

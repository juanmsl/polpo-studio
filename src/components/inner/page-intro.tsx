import { Typography } from 'polpo/components';

import { SectionLabel } from '@/components/ui/section-label';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/cn';

type PageIntroProps = {
  label: string;
  title: string;
  intro: string;
  /** Max width of the title, to break it like the design. */
  titleClassName?: string;
  children?: React.ReactNode;
};

/** Hero of the listing pages (Servicios, Proyectos): label, Display title and intro. */
export const PageIntro = ({ label, title, intro, titleClassName, children }: PageIntroProps) => {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal
      className='flex flex-col items-start gap-6 px-(--page-gutter) pt-28 pb-10 md:pt-36 md:pb-12 lg:pt-40 lg:pb-14'
    >
      <div className='reveal' style={revealIndex(0)}>
        <SectionLabel>{label}</SectionLabel>
      </div>
      <Typography
        variant='hero'
        as='h1'
        noPadding
        className={cn('reveal m-0 max-w-[62.5rem] text-balance lg:text-wrap', titleClassName)}
        style={revealIndex(1)}
      >
        {title}
      </Typography>
      <Typography
        variant='body'
        as='p'
        noPadding
        className='reveal m-0 max-w-[40rem] text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
        style={revealIndex(2)}
      >
        {intro}
      </Typography>
      {children}
    </div>
  );
};

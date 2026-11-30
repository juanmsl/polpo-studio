import { Typography } from 'polpo/components';
import { useId, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { IdeaTerminal } from '@/components/hero/idea-terminal';
import { FieldLines } from '@/components/lines/field-lines';
import { revealIndex, useReveal } from '@/hooks/use-reveal';

type PageCtaProps = {
  title: string;
  /** Text under the title; defaults to the service pages' one. */
  text?: string;
  /** Idea typed in the terminal's placeholder, e.g. "una tienda online". */
  idea: string;
  /** Field of lines on the right (service pages); the listing pages' cards are plain. */
  withLines?: boolean;
};

/** "Llamado a la acción" of the inner pages: card with title, text, the idea terminal and a field of lines. */
export const PageCta = ({ title, text, idea, withLines = true }: PageCtaProps) => {
  const { t } = useTranslation();
  const titleId = useId();
  const ref = useReveal<HTMLDivElement>();
  const ideas = useMemo(() => [idea], [idea]);

  return (
    <section aria-labelledby={titleId} className='px-(--page-gutter) pt-4 pb-16 md:pt-8 md:pb-20 lg:pt-12 lg:pb-30'>
      <div
        ref={ref}
        data-reveal
        className='relative isolate flex flex-col gap-4 overflow-hidden rounded-[1.25rem] border border-accent-ui bg-surface p-6 md:gap-6 md:rounded-[1.75rem] md:p-10 lg:p-14'
      >
        {withLines && (
          <FieldLines className='-z-10 hidden [mask-image:linear-gradient(to_right,transparent_42%,black_70%)] md:block' />
        )}
        <Typography
          variant='header1'
          as='h2'
          id={titleId}
          noPadding
          className='reveal m-0 max-w-[16ch] text-balance'
          style={revealIndex(0)}
        >
          {title}
        </Typography>
        <Typography
          variant='body'
          as='p'
          noPadding
          className='reveal m-0 text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
          style={revealIndex(1)}
        >
          {text ?? t('servicePage.ctaText')}
        </Typography>
        <div className='reveal mt-1 w-full lg:max-w-[37.5rem]' style={revealIndex(2)}>
          <IdeaTerminal ideas={ideas} showSuggestions={false} />
        </div>
      </div>
    </section>
  );
};

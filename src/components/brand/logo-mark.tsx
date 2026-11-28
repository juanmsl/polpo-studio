import { cn } from 'polpo/helpers';

import isotypeUrl from '@/assets/brand/isotype-p-lines.svg?url';

/*
 * [P]OLPO studio: the isotype replaces the first letter at 1.2× the cap height, sitting on the baseline,
 * tinted with accent-ui (accent in dark, accent-deep in light). Size follows the font size.
 */
export const LogoMark = ({ className }: { className?: string }) => (
  <span aria-hidden className={cn('inline-flex items-baseline leading-none text-foreground', className)}>
    <span
      className='inline-block size-[0.955em] bg-accent-ui forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none'
      style={{ mask: `url("${isotypeUrl}") center / contain no-repeat` }}
    />
    <span className='-ml-[0.097em] font-bold tracking-[0.02em]'>OLPO</span>
    <span className='ml-[0.31em] font-code text-[0.458em] text-foreground-soft'>studio</span>
  </span>
);

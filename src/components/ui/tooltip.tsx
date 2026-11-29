import { useEffect, useState } from 'react';

import { cn } from '@/lib/cn';

type TooltipProps = {
  label: string;
  /** Secondary hint, e.g. the keyboard shortcut or the palette number. */
  hint?: string;
  side?: 'left' | 'right' | 'top' | 'bottom';
  children: React.ReactNode;
  className?: string;
};

const SIDE_CLASSES: Record<NonNullable<TooltipProps['side']>, string> = {
  left: 'right-full top-1/2 mr-3 -translate-y-1/2 data-[open=false]:translate-x-1',
  right: 'left-full top-1/2 ml-3 -translate-y-1/2 data-[open=false]:-translate-x-1',
  top: 'bottom-full left-1/2 mb-3 -translate-x-1/2 data-[open=false]:translate-y-1',
  bottom: 'top-full left-1/2 mt-3 -translate-x-1/2 data-[open=false]:-translate-y-1',
};

/**
 * Tooltip from the "Barra de tema" design: inverted pill (foreground on background), Sora SemiBold 13 with a
 * mono hint. Shows on hover and keyboard focus, hides on leave, blur or Escape. It is visual only:
 * the trigger keeps its own accessible name. No portal and no scroll lock.
 */
export const Tooltip = ({ label, hint, side = 'left', children, className }: TooltipProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <span
      className={cn('relative inline-flex', className)}
      onPointerEnter={event => event.pointerType !== 'touch' && setIsOpen(true)}
      onPointerLeave={() => setIsOpen(false)}
      onFocus={event => event.target.matches(':focus-visible') && setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      {children}
      <span
        aria-hidden
        data-open={isOpen}
        className={cn(
          'pointer-events-none absolute z-10 flex items-center gap-2 rounded-[0.5rem] bg-foreground px-3 py-[7px] whitespace-nowrap text-background shadow-[0_6px_16px_rgb(0_0_0/0.25)]',
          'transition-[opacity,translate] duration-(--duration-fast) ease-out data-[open=false]:opacity-0 motion-reduce:translate-none',
          SIDE_CLASSES[side],
        )}
      >
        <span className='text-[0.8125rem] leading-4 font-semibold'>{label}</span>
        {hint && <span className='font-code text-[0.6875rem] leading-4 text-background/60'>{hint}</span>}
      </span>
    </span>
  );
};

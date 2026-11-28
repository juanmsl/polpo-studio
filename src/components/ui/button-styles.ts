import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'text';

/** "Botón" component from Figma: pill, Sora SemiBold 15/20; hover accent → accent-2 (150 ms). */
export const buttonClasses = (variant: ButtonVariant, className?: string) =>
  cn(
    'inline-flex items-center justify-center gap-2.5 rounded-pill py-[0.9375rem] text-button leading-5 font-semibold whitespace-nowrap transition-colors duration-(--duration-fast)',
    variant === 'primary' && 'bg-accent-ui px-6 text-on-accent hover:bg-accent-2',
    variant === 'secondary' && 'border border-border px-6 text-foreground hover:border-foreground/40',
    variant === 'text' && 'text-foreground hover:text-accent-text',
    className,
  );

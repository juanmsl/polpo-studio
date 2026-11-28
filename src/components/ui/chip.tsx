import { cn } from '@/lib/cn';

/** "Chip" from Figma: mono 12/16 pill; active = accent 14 % fill + 70 % border. */
export const Chip = ({ children, isActive = false }: { children: React.ReactNode; isActive?: boolean }) => (
  <span
    className={cn(
      'inline-flex rounded-pill border px-3 py-1.5 font-code text-small leading-4 whitespace-nowrap',
      isActive ? 'border-accent-ui/70 bg-accent-ui/14 text-accent-text' : 'border-border text-foreground-soft',
    )}
  >
    {children}
  </span>
);

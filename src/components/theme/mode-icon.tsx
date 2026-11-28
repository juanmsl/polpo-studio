import { LuMoon, LuSun } from 'react-icons/lu';

import { cn } from '@/lib/cn';

/** Moon in dark mode, sun in light mode. Driven by CSS so it is right before hydration. */
export const ModeIcon = ({ className }: { className?: string }) => (
  <>
    <LuMoon aria-hidden className={cn('hidden scheme-dark:block', className)} />
    <LuSun aria-hidden className={cn('hidden scheme-light:block', className)} />
  </>
);

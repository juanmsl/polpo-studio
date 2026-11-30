import { cn } from '@/lib/cn';

/*
 * 404 (docs/LINE-ILLUSTRATIONS.md › 6): a field of dark vertical lines; one accent line escapes from it,
 * loops and gets lost to the right, ending in an accent-2 dot. Drawn in a 1440 × 900 box that covers the page.
 */
const WIDTH = 1440;
const HEIGHT = 900;
const FIELD = Array.from({ length: WIDTH / 10 + 2 }, (_, index) => index * 10 - 4);

const LOST_LINE =
  'M546 -20 C546 120 548 250 546 320 C544 380 520 430 560 450 C610 475 690 430 688 370 C686 310 640 280 600 300 C560 320 562 380 620 395 C700 415 760 330 840 345 C920 360 960 392 1030 372 C1080 357 1100 330 1127 330';

export const LostLine = ({ className }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    preserveAspectRatio='xMidYMid slice'
    className={cn('pointer-events-none', className)}
    fill='none'
  >
    <g className='stroke-line-base' strokeWidth={1}>
      {FIELD.map(x => (
        <line key={x} x1={x} y1={-20} x2={x} y2={HEIGHT + 20} />
      ))}
    </g>
    <path d={LOST_LINE} pathLength={1} className='lost-line stroke-accent-ui' strokeWidth={1.4} />
    <circle cx={1127} cy={330} r={4} className='lost-line-dot fill-accent-2' />
  </svg>
);

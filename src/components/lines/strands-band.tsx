import { useMemo } from 'react';

import { BANNER_GATHER, smoothstep } from './geometry';

import { useReveal } from '@/hooks/use-reveal';
import { cn } from '@/lib/cn';

/*
 * "Hebras" (docs/LINE-ILLUSTRATIONS.md › 4): the Campo lines converge into 8 points (one per service),
 * 160 px apart, over 170 px of height, with e = t²(3 − 2t). The banner already gathers them halfway
 * (BANNER_GATHER) while it is pinned, so the band starts from there. Draws in when it enters the viewport.
 */
const WIDTH = 1440;
const HEIGHT = 180;
const CONVERGE = 170;
const SPACING = 10;
const POINTS = Array.from({ length: 8 }, (_, index) => 160 + index * 160);

const strandPaths = () => {
  const paths: Array<string> = [];

  for (let x = -SPACING; x <= WIDTH + SPACING; x += SPACING) {
    const target = POINTS.reduce((closest, point) => (Math.abs(point - x) < Math.abs(closest - x) ? point : closest));
    const start = x + (target - x) * BANNER_GATHER;
    let d = '';

    for (let y = 0; y <= CONVERGE; y += 5) {
      const e = smoothstep(y / CONVERGE);

      d += `${y === 0 ? 'M' : 'L'}${(start + (target - start) * e).toFixed(1)} ${y}`;
    }

    paths.push(d);
  }

  return paths;
};

export const StrandsBand = ({ className }: { className?: string }) => {
  const ref = useReveal<HTMLDivElement>();
  const paths = useMemo(strandPaths, []);

  return (
    <div ref={ref} data-reveal aria-hidden className={cn('strands relative h-45 w-full', className)}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio='none'
        className='absolute inset-0 size-full'
        fill='none'
      >
        <defs>
          <linearGradient id='strands-gradient' x1='0' y1='0' x2='0' y2={CONVERGE} gradientUnits='userSpaceOnUse'>
            <stop offset='0' style={{ stopColor: 'var(--color-line-base)' }} />
            <stop offset='1' style={{ stopColor: 'var(--color-accent)' }} />
          </linearGradient>
        </defs>
        {paths.map(d => (
          <path
            key={d}
            d={d}
            pathLength={1}
            stroke='url(#strands-gradient)'
            strokeWidth={0.8}
            vectorEffect='non-scaling-stroke'
            className='strand'
          />
        ))}
      </svg>
      {POINTS.map(point => (
        <span
          key={point}
          className='strand-dot absolute size-1.5 -translate-1/2 rounded-pill bg-accent-text'
          style={{ left: `${(point / WIDTH) * 100}%`, top: `${(CONVERGE / HEIGHT) * 100}%` }}
        />
      ))}
    </div>
  );
};

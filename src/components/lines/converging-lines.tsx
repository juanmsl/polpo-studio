import { useMemo } from 'react';

import { smoothstep } from './geometry';

import { cn } from '@/lib/cn';

/* "Idea recibida": lines spread on the left converge into one point (with a ring) on the right. */
const WIDTH = 560;
const HEIGHT = 200;
const LINES = 36;
const POINT: [number, number] = [540, 100];

const convergingPaths = () =>
  Array.from({ length: LINES }, (_, index) => {
    const startY = (index / (LINES - 1)) * HEIGHT;
    let d = '';

    for (let x = 0; x <= POINT[0]; x += 10) {
      const e = smoothstep(Math.min(1, x / POINT[0]));

      d += `${x === 0 ? 'M' : 'L'}${x} ${(startY + (POINT[1] - startY) * e).toFixed(1)}`;
    }

    return d;
  });

export const ConvergingLines = ({ className }: { className?: string }) => {
  const paths = useMemo(convergingPaths, []);

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={cn('converging block w-full', className)}
      fill='none'
    >
      <defs>
        <linearGradient id='converging-gradient' x1='0' y1='0' x2={WIDTH} y2='0' gradientUnits='userSpaceOnUse'>
          <stop offset='0' style={{ stopColor: 'var(--color-line-deep)' }} />
          <stop offset='0.6' style={{ stopColor: 'var(--color-accent)' }} />
          <stop offset='1' style={{ stopColor: 'var(--color-accent-2)' }} />
        </linearGradient>
      </defs>
      {paths.map(d => (
        <path
          key={d}
          d={d}
          pathLength={1}
          stroke='url(#converging-gradient)'
          strokeWidth={0.8}
          className='converging-line'
        />
      ))}
      <circle cx={POINT[0]} cy={POINT[1]} r={10} strokeWidth={1} className='stroke-accent-text' />
      <circle cx={POINT[0]} cy={POINT[1]} r={4} className='fill-accent-2' />
    </svg>
  );
};

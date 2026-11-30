import { useEffect, useRef } from 'react';

import { cn } from '@/lib/cn';

/*
 * 500 (docs/LINE-ILLUSTRATIONS.md › 6): 16 copies of a tangled curve, accent → accent-2, and a dotted line
 * leaving the knot. The phase moves slowly ("ya estamos desenredándolo"); static with reduced motion.
 */
const COPIES = 16;
const SAMPLES = 220;
const CENTER: [number, number] = [260, 200];

const tangledPath = (phase: number) => {
  let d = '';

  for (let i = 0; i <= SAMPLES; i++) {
    const t = (i / SAMPLES) * Math.PI * 2;
    const x = CENTER[0] + 250 * (0.75 * Math.sin(3 * t + phase) + 0.25 * Math.sin(7 * t));
    const y = CENTER[1] + 185 * (0.7 * Math.cos(2 * t + phase) + 0.3 * Math.sin(5 * t - phase));

    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  return d;
};

export const TangledLines = ({ className }: { className?: string }) => {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = groupRef.current;

    if (!group || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const paths = Array.from(group.querySelectorAll('path'));
    let rafId = 0;

    const tick = (now: number) => {
      paths.forEach((path, index) => path.setAttribute('d', tangledPath(index * 0.06 + now / 9000)));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <svg
      aria-hidden
      viewBox='0 0 720 420'
      className={cn('pointer-events-none overflow-visible', className)}
      fill='none'
    >
      <g ref={groupRef}>
        {Array.from({ length: COPIES }, (_, index) => (
          <path
            key={index}
            d={tangledPath(index * 0.06)}
            strokeWidth={0.8}
            style={{
              stroke: `color-mix(in oklab, var(--color-accent-2) ${Math.round((index / (COPIES - 1)) * 100)}%, var(--color-accent))`,
            }}
          />
        ))}
      </g>
      <path d='M450 240 C540 256 620 300 720 290' strokeDasharray='3 6' strokeWidth={1.2} className='stroke-accent' />
    </svg>
  );
};

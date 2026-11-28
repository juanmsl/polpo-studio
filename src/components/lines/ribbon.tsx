import { useMemo } from 'react';

import { cn } from '@/lib/cn';

/*
 * "Cinta" (docs/LINE-ILLUSTRATIONS.md › 3): N lines interpolated between two curves A and B that
 * cross each other, which creates the twists. Colors go accent → accent-2 and follow the palette.
 */
type RibbonProps = {
  /** Varies frequency and phase so every ribbon is different. */
  seed?: number;
  lines?: number;
  className?: string;
};

const WIDTH = 640;
const HEIGHT = 190;
const SAMPLES = 120;

const ribbonPaths = (seed: number, lines: number) => {
  const frequency = 2.2 + (seed % 3) * 0.35;
  const phase = seed * 1.3;
  const center = HEIGHT / 2;
  const amplitude = HEIGHT * 0.44;
  const paths: Array<string> = [];

  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    let d = '';

    for (let s = 0; s <= SAMPLES; s++) {
      const u = s / SAMPLES;
      const envelope = 0.7 + 0.3 * Math.sin(Math.PI * 2 * u * 0.6 + phase * 0.5);
      const a = center + amplitude * envelope * Math.sin(Math.PI * 2 * frequency * u + phase);
      const b = center - amplitude * envelope * Math.sin(Math.PI * 2 * frequency * u + phase + 0.35);
      const y = a + (b - a) * t;

      d += `${s === 0 ? 'M' : 'L'}${(u * WIDTH).toFixed(1)} ${y.toFixed(1)}`;
    }

    paths.push(d);
  }

  return paths;
};

export const Ribbon = ({ seed = 0, lines = 40, className }: RibbonProps) => {
  const paths = useMemo(() => ribbonPaths(seed, lines), [seed, lines]);

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio='none'
      className={cn('block overflow-visible', className)}
      fill='none'
    >
      {paths.map((d, index) => {
        const mix = Math.round((index / (paths.length - 1)) * 100);

        return (
          <path
            key={d}
            d={d}
            strokeWidth={0.7}
            vectorEffect='non-scaling-stroke'
            style={{ stroke: `color-mix(in oklab, var(--color-accent-2) ${mix}%, var(--color-accent))` }}
          />
        );
      })}
    </svg>
  );
};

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
  /** Fraction (0–1) of the ribbon's length that is drawn, stretched to the full width: fewer twists in small boxes. */
  span?: number;
  className?: string;
};

const WIDTH = 640;
const HEIGHT = 190;
const SAMPLES = 120;

/**
 * Y (0–1, relative to the height) of line `t` (0–1) at horizontal position `u` (0–1).
 * `time` (ms) makes the ribbon undulate; 0 gives the static shape.
 */
export const ribbonY = (seed: number, t: number, u: number, time = 0) => {
  const frequency = 2.2 + (seed % 3) * 0.35;
  const phase = seed * 1.3 + time / 2600;
  const envelope = 0.7 + 0.3 * Math.sin(Math.PI * 2 * u * 0.6 + phase * 0.5);
  const a = 0.5 + 0.44 * envelope * Math.sin(Math.PI * 2 * frequency * u + phase);
  const b = 0.5 - 0.44 * envelope * Math.sin(Math.PI * 2 * frequency * u + phase + 0.35);

  return a + (b - a) * t;
};

const ribbonPaths = (seed: number, lines: number, span: number) => {
  const paths: Array<string> = [];

  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    let d = '';

    for (let s = 0; s <= SAMPLES; s++) {
      const u = s / SAMPLES;

      d += `${s === 0 ? 'M' : 'L'}${(u * WIDTH).toFixed(1)} ${(ribbonY(seed, t, u * span) * HEIGHT).toFixed(1)}`;
    }

    paths.push(d);
  }

  return paths;
};

export const Ribbon = ({ seed = 0, lines = 40, span = 1, className }: RibbonProps) => {
  const paths = useMemo(() => ribbonPaths(seed, lines, span), [seed, lines, span]);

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

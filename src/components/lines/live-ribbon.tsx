import { useEffect, useRef } from 'react';

import { easeInOutCubic } from './geometry';
import { readPalette } from './line-background';
import { ribbonY } from './ribbon';

import { cn } from '@/lib/cn';
import { useTheme } from '@/theme/preferences';

import type { LinePalette } from './line-renderer';

const LINES = 40;
const SAMPLES = 90;
const DRAW_IN_MS = 900;
const POINTER_EASING = 0.12;

type Rgb = LinePalette['accent'];

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/**
 * Animated "brazo" (Cinta) for the open service row: it draws in, undulates slowly and opens up around the
 * cursor (lines move away from it vertically, like the Campo lens). Static with reduced motion.
 */
export const LiveRibbon = ({ seed, className }: { seed: number; className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const paletteRef = useRef<LinePalette | null>(null);
  const theme = useTheme();

  useEffect(() => {
    const probe = probeRef.current;

    if (probe && theme.resolvedColorScheme) {
      paletteRef.current = readPalette(probe, theme.resolvedColorScheme === 'dark');
    }
  }, [theme.palette, theme.customColor, theme.resolvedColorScheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let width = 0;
    let height = 0;
    let rafId = 0;
    let target: [number, number] | null = null;
    let lens: [number, number] | null = null;

    const draw = (now: number) => {
      const palette = paletteRef.current;

      if (palette && width > 0) {
        const time = reducedMotion ? 0 : now - start;
        const progress = reducedMotion ? 1 : easeInOutCubic(Math.min(1, time / DRAW_IN_MS));

        if (target) {
          lens = lens
            ? [lens[0] + (target[0] - lens[0]) * POINTER_EASING, lens[1] + (target[1] - lens[1]) * POINTER_EASING]
            : target;
        } else {
          lens = null;
        }

        const sigma = Math.max(40, width * 0.12);
        const push = height * 0.35;

        context.clearRect(0, 0, width, height);
        context.lineWidth = 0.7;

        for (let i = 0; i < LINES; i++) {
          const t = i / (LINES - 1);
          const visible = Math.ceil(SAMPLES * progress);

          context.beginPath();

          for (let s = 0; s <= visible; s++) {
            const u = s / SAMPLES;
            const x = u * width;
            let y = ribbonY(seed, t, u, time) * height;

            if (lens) {
              const dx = x - lens[0];
              const dy = y - lens[1];
              const influence = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));

              y += Math.sign(dy || 1) * push * influence;
            }

            if (s === 0) {
              context.moveTo(x, y);
            } else {
              context.lineTo(x, y);
            }
          }

          const color = mix(palette.accent, palette.accent2, t);

          context.strokeStyle = `rgb(${color[0] | 0} ${color[1] | 0} ${color[2] | 0})`;
          context.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw);
      }
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || reducedMotion) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      target = x >= 0 && y >= -40 && x <= rect.width && y <= rect.height + 40 ? [x, y] : null;
    };

    resizeObserver.observe(canvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [seed]);

  return (
    <div aria-hidden className={cn('relative', className)}>
      <canvas ref={canvasRef} className='block size-full' />
      <span ref={probeRef} className='hidden' />
    </div>
  );
};

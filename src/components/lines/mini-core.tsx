import { useEffect, useRef } from 'react';

import { CORE, contourPoint, traceSpline, type Point } from './geometry';
import { readPalette } from './line-background';

import { cn } from '@/lib/cn';
import { useTheme } from '@/theme/preferences';

import type { LinePalette } from './line-renderer';

const rgba = ([r, g, b]: [number, number, number], alpha = 1) => `rgb(${r | 0} ${g | 0} ${b | 0} / ${alpha})`;

const mix = (a: LinePalette['accent'], b: LinePalette['accent'], t: number): LinePalette['accent'] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/**
 * Small Núcleo (Estudio section): 36 contours that breathe, turn slowly and lean towards the cursor.
 * Pauses offscreen; static with reduced motion.
 */
export const MiniCore = ({ className }: { className?: string }) => {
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
    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = false;
    let pointer: Point | null = null;
    let lean: Point = [0, 0];

    const draw = (now: number) => {
      const palette = paletteRef.current;

      if (!palette || width === 0) {
        return;
      }

      const time = reducedMotion ? 0 : now;
      const center: Point = [width / 2, height / 2];
      const radius = Math.min(width, height) * 0.42;
      const target: Point = pointer ? [(pointer[0] - center[0]) * 0.08, (pointer[1] - center[1]) * 0.08] : [0, 0];

      lean = [lean[0] + (target[0] - lean[0]) * 0.08, lean[1] + (target[1] - lean[1]) * 0.08];
      context.clearRect(0, 0, width, height);
      context.lineWidth = 0.9;

      for (let k = 0; k < CORE.contours; k++) {
        const points: Array<Point> = [];
        const shift = 1 - k / CORE.contours;

        for (let i = 0; i < CORE.samples; i++) {
          const theta = (i / CORE.samples) * Math.PI * 2 + time / 24000;
          const [x, y] = contourPoint(center, radius, k, theta, time);

          // Inner contours lean more towards the cursor.
          points.push([x + lean[0] * (1 - shift), y + lean[1] * (1 - shift)]);
        }

        context.beginPath();
        traceSpline(context, points, { closed: true });
        context.strokeStyle = rgba(
          mix(palette.lineDeep, palette.accent2, k / (CORE.contours - 1)),
          palette.isDark ? 0.85 : 0.75,
        );
        context.stroke();
      }
    };

    const tick = (now: number) => {
      draw(now);

      if (isVisible && !reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      width = entry.contentRect.width;
      height = entry.contentRect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    });

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;

      if (isVisible) {
        start();
      }
    });

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      pointer = event.pointerType === 'touch' ? null : [event.clientX - rect.left, event.clientY - rect.top];
    };

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div aria-hidden className={cn('relative', className)}>
      <canvas ref={canvasRef} className='block size-full' />
      <span ref={probeRef} className='hidden' />
    </div>
  );
};

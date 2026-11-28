import { useEffect, useRef, useState } from 'react';

import { isLoaderActive, LOADER_DONE_EVENT } from './loader-script';

import { LogoMark } from '@/components/brand/logo-mark';
import { CORE, contourPoint, easeInOutCubic, traceSpline, type Point } from '@/components/lines/geometry';
import { readPalette } from '@/components/lines/line-background';

import type { LinePalette } from '@/components/lines/line-renderer';

/*
 * Initial loader, option B "El núcleo se dibuja" (docs/DESIGN.md, docs/LINE-ILLUSTRATIONS.md):
 * 36 contours draw in order as progress, with a rotating conic gradient; at 100 % a ✓ appears,
 * the core breathes once (+6 %), holds 700 ms and expands ×3.4 while fading out (450 ms).
 * Progress follows real readiness (fonts, page load, hydration) but never runs shorter than 1.2 s.
 */
const MIN_LOAD_MS = 1200;
const MAX_LOAD_MS = 3000;
const FINISH_MS = 250;
const READY_HOLD_MS = 700;
const BREATHE_MS = 500;
const EXIT_MS = 450;
const CAPPED_PROGRESS = 0.9;

const rgba = ([r, g, b]: [number, number, number], alpha = 1) => `rgb(${r | 0} ${g | 0} ${b | 0} / ${alpha})`;

const whenReady = () =>
  Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>(resolve => {
          window.addEventListener('load', () => resolve(), { once: true });
        }),
  ]);

const finish = () => {
  document.documentElement.removeAttribute('data-loader');
  window.dispatchEvent(new Event(LOADER_DONE_EVENT));
};

export const InitialLoader = ({ preparing, ready }: { preparing: string; ready: string }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!isLoaderActive()) {
      setIsDone(true);
      window.dispatchEvent(new Event(LOADER_DONE_EVENT));

      return;
    }

    const root = rootRef.current;
    const canvas = canvasRef.current;
    const probe = probeRef.current;
    const context = canvas?.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!root || !canvas || !probe || !context) {
      finish();
      setIsDone(true);

      return;
    }

    const start = performance.now();
    const palette: LinePalette = readPalette(probe, getComputedStyle(root).colorScheme.includes('dark'));
    let readyAt: number | null = null;
    let doneAt: number | null = null;
    let rafId = 0;
    let lastPercent = -1;

    // The app is hydrated at this point (effects run after hydration); wait for fonts and load, with a cap.
    void Promise.race([
      whenReady(),
      new Promise(resolve => {
        setTimeout(resolve, MAX_LOAD_MS);
      }),
    ]).then(() => {
      readyAt = performance.now();
    });

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Follows the 1.2 s timeline, held at 90 % until ready, then finishes in 250 ms.
    const progressAt = (now: number) => {
      const timeline = easeInOutCubic(Math.min(1, (now - start) / MIN_LOAD_MS));
      const finishing =
        readyAt === null ? CAPPED_PROGRESS : CAPPED_PROGRESS + ((now - readyAt) / FINISH_MS) * (1 - CAPPED_PROGRESS);

      return Math.min(timeline, finishing, 1);
    };

    const setTexts = (percent: number, isComplete: boolean) => {
      if (percent === lastPercent) {
        return;
      }

      lastPercent = percent;

      if (numberRef.current) {
        numberRef.current.textContent = isComplete ? '✓' : String(percent);
      }

      if (labelRef.current) {
        labelRef.current.textContent = isComplete ? ready : preparing;
      }
    };

    const draw = (now: number, progress: number, sinceDone: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const center: Point = [width / 2, height / 2];
      const radius = Math.min(width, height) * 0.36;
      const rings = progress * CORE.contours;
      const breathe = sinceDone > 0 ? 1 + Math.sin(Math.min(1, sinceDone / BREATHE_MS) * Math.PI) * 0.06 : 1;
      const exit = easeInOutCubic(Math.min(1, Math.max(0, sinceDone - READY_HOLD_MS) / EXIT_MS));
      const scale = breathe * (1 + 2.4 * exit);

      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(center[0], center[1]);
      context.scale(scale, scale);
      context.translate(-center[0], -center[1]);

      // Conic gradient deep → accent → accent-2 → deep, one turn every ~5.7 s.
      const gradient = context.createConicGradient(now / 900, center[0], center[1]);

      gradient.addColorStop(0, rgba(palette.lineDeep));
      gradient.addColorStop(0.33, rgba(palette.accent));
      gradient.addColorStop(0.66, rgba(palette.accent2));
      gradient.addColorStop(1, rgba(palette.lineDeep));
      context.strokeStyle = gradient;
      context.lineWidth = 1;
      context.lineCap = 'round';
      context.lineJoin = 'round';

      for (let k = 0; k < Math.ceil(rings); k++) {
        const part = Math.min(1, rings - k);
        const points: Array<Point> = [];

        for (let i = 0; i < CORE.samples; i++) {
          points.push(contourPoint(center, radius, k, (i / CORE.samples) * Math.PI * 2, now));
        }

        context.globalAlpha = 0.35 + (0.65 * k) / CORE.contours;
        context.beginPath();
        traceSpline(context, points, { closed: true, progress: part });
        context.stroke();
      }

      context.restore();
      root.style.opacity = String(1 - exit);

      return exit >= 1;
    };

    const tick = (now: number) => {
      const progress = progressAt(now);

      if (progress >= 1 && doneAt === null) {
        doneAt = now;
      }

      const sinceDone = doneAt === null ? 0 : now - doneAt;

      setTexts(Math.round(progress * 100), progress >= 1);

      const isFinished = reducedMotion ? sinceDone > 0 && fadeOutLogo(sinceDone) : draw(now, progress, sinceDone);

      if (isFinished) {
        finish();
        setIsDone(true);

        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    // Reduced motion: only the logo fades (CSS fades it in); fade the overlay out once ready.
    const fadeOutLogo = (sinceDone: number) => {
      const exit = Math.min(1, sinceDone / EXIT_MS);

      root.style.opacity = String(1 - exit);

      return exit >= 1;
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [preparing, ready]);

  if (isDone) {
    return null;
  }

  return (
    <div ref={rootRef} aria-hidden className='site-loader fixed inset-0 z-[100] bg-background text-foreground'>
      <span ref={probeRef} className='hidden' />
      <canvas ref={canvasRef} className='absolute inset-0 size-full motion-reduce:hidden' />
      <span
        ref={numberRef}
        className='absolute top-1/2 left-1/2 -translate-1/2 font-code text-[0.9375rem] font-medium motion-reduce:hidden'
      >
        0
      </span>
      <span
        ref={labelRef}
        className='absolute inset-x-0 bottom-[7vh] text-center font-code text-small font-medium text-foreground-soft motion-reduce:hidden'
      >
        {preparing}
      </span>
      <span className='loader-logo absolute top-1/2 left-1/2 hidden -translate-1/2 text-[1.75rem] motion-reduce:block'>
        <LogoMark />
      </span>
    </div>
  );
};

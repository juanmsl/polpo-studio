import { useEffect, useRef } from 'react';

import { LineRenderer, type LineMode, type LinePalette, type Rgb } from './line-renderer';

import { isLoaderActive, LOADER_DONE_EVENT } from '@/components/loader/loader-script';
import { cn } from '@/lib/cn';
import { useTheme } from '@/theme/preferences';

const MAX_DPR = 2;

export const parseColor = (value: string): Rgb => {
  const numbers = value.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];

  // color(srgb r g b) uses 0–1 channels; rgb() uses 0–255.
  return value.startsWith('color(')
    ? [numbers[0] * 255, numbers[1] * 255, numbers[2] * 255]
    : [numbers[0], numbers[1], numbers[2]];
};

/** Resolves theme tokens (including light-dark()) to RGB through a probe element. */
export const readPalette = (probe: HTMLElement, isDark: boolean): LinePalette => {
  const read = (token: string) => {
    probe.style.color = `var(${token})`;

    return parseColor(getComputedStyle(probe).color);
  };

  return {
    lineBase: read('--color-line-base'),
    accent: read('--color-accent'),
    accent2: read('--color-accent-2'),
    lineDeep: read('--color-line-deep'),
    accentText: read('--color-accent-text'),
    isDark,
  };
};

type LineBackgroundProps = {
  className?: string;
  /** "Fundido lectura": fade so lines don't compete with the copy (see .reading-fade). */
  readingFade?: boolean;
  /** Fixed illustration; by default it follows the background chosen in the theme bar. */
  mode?: LineMode;
  /** Scroll-driven gathering of the lines into the 8 strands (0–1), read every frame. */
  gather?: () => number;
};

/**
 * Campo / Núcleo line illustration (decorative). Follows the active palette, color scheme and the
 * background chosen in the theme bar; pauses offscreen and respects reduced motion.
 */
export const LineBackground = ({ className, readingFade = true, mode, gather }: LineBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const rendererRef = useRef<LineRenderer | null>(null);
  const theme = useTheme();

  // Renderer lifecycle: size, visibility, pointer, motion preferences.
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) {
      return;
    }

    const renderer = new LineRenderer(canvas);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(hover: none)');
    let isVisible = false;

    rendererRef.current = renderer;

    const updateRunning = () => {
      if (isVisible && document.visibilityState === 'visible') {
        renderer.start();
      } else {
        renderer.stop();
      }
    };

    const updateMotion = () => {
      renderer.setReducedMotion(reducedMotion.matches);
      renderer.setDrift(coarsePointer.matches);
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;

      renderer.setSize(width, height, Math.min(MAX_DPR, window.devicePixelRatio || 1));
    });

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      updateRunning();
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const isInside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

      renderer.setPointer(isInside ? [x, y] : null);
    };

    const onPointerLeave = () => renderer.setPointer(null);

    updateMotion();
    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    reducedMotion.addEventListener('change', updateMotion);
    coarsePointer.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateRunning);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    return () => {
      renderer.destroy();
      rendererRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener('change', updateMotion);
      coarsePointer.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateRunning);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    rendererRef.current?.setGatherSource(gather ?? null);
  }, [gather]);

  // Colors follow the palette and the rendered color scheme.
  useEffect(() => {
    const renderer = rendererRef.current;
    const probe = probeRef.current;

    if (!renderer || !probe || !theme.resolvedColorScheme) {
      return;
    }

    renderer.setPalette(readPalette(probe, theme.resolvedColorScheme === 'dark'));
  }, [theme.palette, theme.customColor, theme.resolvedColorScheme]);

  // Campo / Núcleo: the first value draws in, later changes morph.
  const hasDrawn = useRef(false);

  useEffect(() => {
    const renderer = rendererRef.current;

    const background = mode ?? theme.background;

    if (!renderer || !background) {
      return;
    }

    if (hasDrawn.current) {
      renderer.setMode(background);

      return;
    }

    // First draw: the entrance plays after the initial loader (if it is showing).
    const draw = () => {
      hasDrawn.current = true;
      renderer.setMode(background);
      renderer.playEntrance();
    };

    if (!isLoaderActive()) {
      draw();

      return;
    }

    window.addEventListener(LOADER_DONE_EVENT, draw, { once: true });

    return () => window.removeEventListener(LOADER_DONE_EVENT, draw);
  }, [mode, theme.background]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <canvas ref={canvasRef} className='block size-full' />
      <span ref={probeRef} className='hidden' />
      {readingFade && <div className='reading-fade' />}
    </div>
  );
};

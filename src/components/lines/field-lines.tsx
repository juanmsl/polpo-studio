import { useEffect, useRef } from 'react';

import { FIELD, splinePath, type Point } from '@/components/lines/geometry';
import { cn } from '@/lib/cn';

/*
 * Small "Campo" (docs/LINE-ILLUSTRATIONS.md › 1) for the call-to-action cards: vertical lines every 10 px
 * that part around a lens. The lens rests on the right and follows the cursor over the card.
 * Colors come from the tokens (line-base → accent) with color-mix, so they follow the palette and mode.
 */
const STEP_X = 10;
const STEP_Y = 20;
const SIGMA = 120;
const PUSH = 70;
const EASING = 0.12;
/** Lens rest position, relative to the box (0–1). */
const REST: [number, number] = [0.8, 0.5];

/* Same displacement as the banner's Campo, drawn through its points with the same Catmull-Rom spline. */
const buildPath = (x: number, height: number, lens: Point) => {
  const points: Array<Point> = [];
  let closeness = 0;

  for (let y = -STEP_Y; y <= height + STEP_Y; y += STEP_Y) {
    const dx = x - lens[0];
    const dy = y - lens[1];
    const distance = Math.hypot(dx, dy) || 1;
    const force = Math.exp(-(distance * distance) / (2 * SIGMA * SIGMA));

    closeness = Math.max(closeness, force);
    points.push([x + (dx / distance) * PUSH * force, y + (dy / distance) * PUSH * force * FIELD.verticalPush]);
  }

  return { d: splinePath(points), closeness };
};

/** Fills its positioned parent; pointer moves over that parent drive the lens. */
export const FieldLines = ({ className }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;

    if (!svg || !host) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let lens: Point = [0, 0];
    let target: Point = [0, 0];
    let rafId = 0;
    let paths: Array<SVGPathElement> = [];

    const render = () => {
      paths.forEach((path, index) => {
        const { d, closeness } = buildPath(index * STEP_X, height, lens);
        const t = Math.min(1, closeness * 1.5);

        path.setAttribute('d', d);
        path.style.stroke = `color-mix(in oklab, var(--color-line-base), var(--color-accent-ui) ${Math.round(t * 100)}%)`;
        path.style.strokeWidth = `${0.6 + closeness * 0.7}`;
      });
    };

    const tick = () => {
      lens = [lens[0] + (target[0] - lens[0]) * EASING, lens[1] + (target[1] - lens[1]) * EASING];
      render();

      if (Math.abs(target[0] - lens[0]) > 0.3 || Math.abs(target[1] - lens[1]) > 0.3) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const moveTo = (point: Point) => {
      target = point;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

      const count = Math.ceil(width / STEP_X) + 1;

      svg.replaceChildren();
      paths = Array.from({ length: count }, () => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

        path.setAttribute('fill', 'none');
        svg.append(path);

        return path;
      });

      target = [width * REST[0], height * REST[1]];
      lens = target;
      render();
    });

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return;
      }

      const rect = svg.getBoundingClientRect();

      moveTo([event.clientX - rect.left, event.clientY - rect.top]);
    };

    const onPointerLeave = () => moveTo([width * REST[0], height * REST[1]]);

    resizeObserver.observe(svg);

    if (!reducedMotion) {
      host.addEventListener('pointermove', onPointerMove);
      host.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      preserveAspectRatio='none'
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
    />
  );
};

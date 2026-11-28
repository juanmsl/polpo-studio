import { useEffect, useRef, useState } from 'react';

/**
 * Progress (0–1) of an element through the viewport: 0 when its top reaches `start` (fraction of the
 * viewport height from the top), 1 when its bottom reaches `end`. Updated on scroll with rAF.
 */
export const useScrollProgress = <T extends HTMLElement>({ start = 0.85, end = 0.55 } = {}) => {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const from = viewport * start;
      const to = viewport * end;
      const total = rect.height + (from - to);
      const value = (from - rect.top) / total;

      setProgress(Math.min(1, Math.max(0, value)));
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [start, end]);

  return { ref, progress };
};

import { useEffect, useRef } from 'react';

/**
 * Marks the element with `data-revealed` the first time it enters the viewport.
 * Children with `.reveal` fade in + 24 px up, staggered 60 ms by `--reveal-index` (see base.css).
 */
export const useReveal = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.revealed = '';
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
};

/** Style for the n-th staggered child. */
export const revealIndex = (index: number) => ({ '--reveal-index': index }) as React.CSSProperties;

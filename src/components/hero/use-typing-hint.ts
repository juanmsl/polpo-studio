import { useEffect, useState } from 'react';

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;
const GAP_MS = 300;

/**
 * Types the suggestions one after another (as an animated placeholder) while `active`.
 * With reduced motion it returns the first suggestion, static.
 */
export const useTypingHint = (suggestions: Array<string>, active: boolean) => {
  const [hint, setHint] = useState(suggestions[0] ?? '');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!active || reducedMotion || suggestions.length === 0) {
      setHint(suggestions[0] ?? '');

      return;
    }

    let index = 0;
    let length = suggestions[0].length;
    let deleting = true;
    let timeout: ReturnType<typeof setTimeout>;

    const step = () => {
      const word = suggestions[index];

      if (deleting) {
        length -= 1;

        if (length <= 0) {
          deleting = false;
          index = (index + 1) % suggestions.length;
          length = 0;
          setHint('');
          timeout = setTimeout(step, GAP_MS);

          return;
        }

        setHint(word.slice(0, length));
        timeout = setTimeout(step, DELETE_MS);

        return;
      }

      length += 1;
      setHint(word.slice(0, length));

      if (length >= word.length) {
        deleting = true;
        timeout = setTimeout(step, HOLD_MS);

        return;
      }

      timeout = setTimeout(step, TYPE_MS);
    };

    timeout = setTimeout(step, HOLD_MS);

    return () => clearTimeout(timeout);
  }, [active, suggestions]);

  return hint;
};

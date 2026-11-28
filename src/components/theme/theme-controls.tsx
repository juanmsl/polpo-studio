import { useEffect } from 'react';

import { ThemeBar } from './theme-bar';
import { ThemeSheet } from './theme-sheet';

import { toggleColorScheme } from '@/theme/preferences';

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName));

/** Theme bar (desktop) or theme sheet (mobile and tablet), plus the "T" shortcut for the color scheme. */
export const ThemeControls = () => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== 't' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.repeat ||
        isEditable(event.target)
      ) {
        return;
      }

      toggleColorScheme();
    };

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <ThemeBar />
      <ThemeSheet />
    </>
  );
};

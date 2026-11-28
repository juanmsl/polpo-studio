import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/*
 * Class merger that knows the project's font-size tokens (text-small, text-header3…), so they are not
 * mistaken for text colors and dropped when combined with e.g. text-foreground-soft.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        { text: ['small', 'label', 'body', 'code', 'button', 'header1', 'header2', 'header3', 'header4', 'hero'] },
      ],
    },
  },
});

export const cn = (...inputs: Array<ClassValue>) => twMerge(clsx(inputs));

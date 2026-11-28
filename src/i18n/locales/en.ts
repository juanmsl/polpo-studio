import type { Translation } from './es';

export const en: Translation = {
  meta: {
    title: 'Polpo Studio — Digital studio for strategy, design and development',
    description:
      'Polpo Studio is a digital studio for strategy, design and development. Write your idea and let’s get started.',
  },
  nav: {
    label: 'Main',
    home: 'Polpo Studio — home',
    studio: 'Studio',
    services: 'Services',
    projects: 'Projects',
    process: 'Process',
    contact: 'Contact',
    startProject: 'Start a project',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    // Example data, to be replaced with the real contact details.
    contactLine: 'hola@polpo.studio · Bogotá / Remote',
  },
  language: {
    label: 'Language',
    names: { es: 'Español', en: 'English' },
    short: { es: 'ES', en: 'EN' },
    switchLabel: 'Language: {{current}}. Switch to {{target}}',
  },
  theme: {
    label: 'Theme',
    toLight: 'Light mode',
    toDark: 'Dark mode',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    palettes: {
      violet: 'Violet',
      lime: 'Lime',
      coral: 'Coral',
      cyan: 'Cyan',
      amber: 'Amber',
      custom: 'Custom tone',
    },
    paletteLabel: '{{name}} palette',
    backgrounds: { field: 'Field', core: 'Core' },
    backgroundLabel: 'Background lines: {{name}}',
    open: 'Customize theme',
    sheet: {
      title: 'Customize Polpo',
      done: 'Done',
      mode: 'Mode',
      dark: 'Dark',
      light: 'Light',
      palette: 'Palette',
      background: 'Background lines',
    },
    custom: {
      title: 'Custom tone',
      close: 'Close',
      saturationBrightness: 'Saturation and brightness',
      saturationBrightnessValue: 'Saturation {{saturation}}%, brightness {{brightness}}%',
      hue: 'Hue',
      hex: 'HEX color',
      apply: 'Apply',
      scale: 'Generated scale',
    },
  },
  hero: {
    path: '~/polpo-studio',
    status: 'available for new projects',
    headline: 'Let’s make your next <accent>idea</accent> real.',
    body: 'Polpo Studio is a digital studio for strategy, design and development. Write your idea and let’s get started.',
  },
  notFound: {
    eyebrow: 'Error 404 · Page not found',
    title: 'We looked under every single line… nothing.',
    backHome: 'Back to home',
  },
};

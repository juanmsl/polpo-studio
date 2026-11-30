import { useSyncExternalStore } from 'react';

import { derivePalette, type CustomPalette } from './color';
import {
  DEFAULT_PALETTE,
  isBackground,
  isPaletteId,
  STORAGE_KEYS,
  type Background,
  type ColorSchemeOverride,
  type PaletteId,
} from './palettes';

export type ColorScheme = 'light' | 'dark';

export type ThemeState = {
  /** Stored override; null follows the system. */
  colorScheme: ColorSchemeOverride | null;
  /** Scheme currently rendered. Null before hydration. */
  resolvedColorScheme: ColorScheme | null;
  palette: PaletteId | null;
  customColor: string | null;
  background: Background | null;
};

const SERVER_STATE: ThemeState = {
  colorScheme: null,
  resolvedColorScheme: null,
  palette: null,
  customColor: null,
  background: null,
};

const CUSTOM_PROPERTIES: Record<keyof CustomPalette, string> = {
  accent: 'accent',
  accent2: 'accent-2',
  gradientEndLight: 'gradient-end-light',
  accent2TextSurface: 'accent-2-text-surface',
  accent2TextBackground: 'accent-2-text-background',
  accentSoft: 'accent-soft',
  accentDeep: 'accent-deep',
  onAccent: 'on-accent',
  lineDeep: 'line-deep',
};

const listeners = new Set<() => void>();
let state: ThemeState | null = null;

const storage = {
  get: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string | null) => {
    try {
      if (value === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    } catch {}
  },
};

const darkQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

const getSystemColorScheme = (): ColorScheme => (darkQuery().matches ? 'dark' : 'light');

const readState = (): ThemeState => {
  const root = document.documentElement;
  const stored = storage.get(STORAGE_KEYS.colorScheme);
  const colorScheme = stored === 'light' || stored === 'dark' ? stored : null;
  const palette = root.dataset.palette;
  const background = root.dataset.background;

  return {
    colorScheme,
    resolvedColorScheme: colorScheme ?? getSystemColorScheme(),
    palette: isPaletteId(palette) ? palette : DEFAULT_PALETTE,
    customColor: root.style.getPropertyValue('--palette-accent').trim() || null,
    background: isBackground(background) ? background : null,
  };
};

const emit = () => {
  state = readState();
  listeners.forEach(listener => listener());
};

const applyColorScheme = (value: ColorSchemeOverride | null) => {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  if (meta) {
    meta.content = value ?? 'light dark';
  }
};

const applyCustomPalette = (palette: CustomPalette | null) => {
  const root = document.documentElement;

  (Object.keys(CUSTOM_PROPERTIES) as Array<keyof CustomPalette>).forEach(key => {
    const property = `--palette-${CUSTOM_PROPERTIES[key]}`;

    if (palette) {
      root.style.setProperty(property, palette[key]);
    } else {
      root.style.removeProperty(property);
    }
  });
};

const applyFromStorage = () => {
  const root = document.documentElement;
  const stored = storage.get(STORAGE_KEYS.colorScheme);
  const palette = storage.get(STORAGE_KEYS.palette);
  const background = storage.get(STORAGE_KEYS.background);

  applyColorScheme(stored === 'light' || stored === 'dark' ? stored : null);

  if (isPaletteId(palette)) {
    root.dataset.palette = palette;
  } else {
    delete root.dataset.palette;
  }

  if (palette === 'custom') {
    try {
      const custom = JSON.parse(storage.get(STORAGE_KEYS.customPalette) ?? '{}') as Record<string, string>;

      Object.entries(custom).forEach(([name, value]) => root.style.setProperty(`--palette-${name}`, value));
    } catch {}
  } else {
    applyCustomPalette(null);
  }

  if (isBackground(background)) {
    root.dataset.background = background;
  }
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);

  if (listeners.size === 1) {
    darkQuery().addEventListener('change', emit);
    window.addEventListener('storage', onStorage);
  }

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0) {
      darkQuery().removeEventListener('change', emit);
      window.removeEventListener('storage', onStorage);
    }
  };
};

function onStorage(event: StorageEvent) {
  if (event.key === null || Object.values(STORAGE_KEYS).includes(event.key as never)) {
    applyFromStorage();
    emit();
  }
}

/** A custom tone saved before a palette token existed gets derived again from its accent. */
const upgradeStoredCustomPalette = () => {
  const root = document.documentElement;
  const accent = root.style.getPropertyValue('--palette-accent').trim();
  const isMissing = (Object.values(CUSTOM_PROPERTIES) as Array<string>).some(
    name => !root.style.getPropertyValue(`--palette-${name}`),
  );

  if (root.dataset.palette === 'custom' && accent && isMissing) {
    storeCustomPalette(derivePalette(accent));
  }
};

const getSnapshot = () => {
  if (!state) {
    upgradeStoredCustomPalette();
    state = readState();
  }

  return state;
};

const getServerSnapshot = () => SERVER_STATE;

export const useTheme = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

/** Sets the color scheme. Choosing the system's current scheme clears the override. */
export const setColorScheme = (target: ColorScheme) => {
  const value = target === getSystemColorScheme() ? null : target;

  storage.set(STORAGE_KEYS.colorScheme, value);
  applyColorScheme(value);
  emit();
};

/** Switches to the opposite of the scheme currently rendered. */
export const toggleColorScheme = () => {
  const rendered = getSnapshot().resolvedColorScheme ?? getSystemColorScheme();

  setColorScheme(rendered === 'dark' ? 'light' : 'dark');
};

export const setPalette = (palette: Exclude<PaletteId, 'custom'>) => {
  document.documentElement.dataset.palette = palette;
  applyCustomPalette(null);
  storage.set(STORAGE_KEYS.palette, palette);
  storage.set(STORAGE_KEYS.customPalette, null);
  emit();
};

function storeCustomPalette(palette: CustomPalette) {
  const stored = Object.fromEntries(
    (Object.keys(CUSTOM_PROPERTIES) as Array<keyof CustomPalette>).map(key => [CUSTOM_PROPERTIES[key], palette[key]]),
  );

  document.documentElement.dataset.palette = 'custom';
  applyCustomPalette(palette);
  storage.set(STORAGE_KEYS.palette, 'custom');
  storage.set(STORAGE_KEYS.customPalette, JSON.stringify(stored));
}

export const setCustomColor = (hex: string) => {
  storeCustomPalette(derivePalette(hex));
  emit();
};

export const setBackground = (background: Background) => {
  document.documentElement.dataset.background = background;
  storage.set(STORAGE_KEYS.background, background);
  emit();
};

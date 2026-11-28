/* Preset palettes. CSS values live in src/styles/tokens.css; these are only used to paint the swatches. */
export const PALETTES = [
  { id: 'violet', accent: '#8b5cf6', accent2: '#e879f9' },
  { id: 'lime', accent: '#c6f432', accent2: '#2dd4bf' },
  { id: 'coral', accent: '#ff5a36', accent2: '#ffb199' },
  { id: 'cyan', accent: '#22d3ee', accent2: '#3b82f6' },
  { id: 'amber', accent: '#f5a524', accent2: '#ef4444' },
] as const;

export type PresetPaletteId = (typeof PALETTES)[number]['id'];

export type PaletteId = PresetPaletteId | 'custom';

export const DEFAULT_PALETTE: PresetPaletteId = 'violet';

export const BACKGROUNDS = ['field', 'core'] as const;

export type Background = (typeof BACKGROUNDS)[number];

export type ColorSchemeOverride = 'light' | 'dark';

export const STORAGE_KEYS = {
  colorScheme: 'polpo:color-scheme',
  palette: 'polpo:palette',
  customPalette: 'polpo:custom-palette',
  background: 'polpo:background',
} as const;

export const isPaletteId = (value: unknown): value is PaletteId =>
  value === 'custom' || PALETTES.some(palette => palette.id === value);

export const isBackground = (value: unknown): value is Background => BACKGROUNDS.includes(value as Background);

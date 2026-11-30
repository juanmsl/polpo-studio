/* Color helpers for the custom tone. Rules: docs/SYSTEM-DESIGN.md › Color › Tono personalizado. */

export type Hsl = { h: number; s: number; l: number };

type Rgb = [number, number, number];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const wrapHue = (hue: number) => ((hue % 360) + 360) % 360;

/** Returns "#rrggbb" for "#rgb" / "#rrggbb" input (with or without "#"), or null if invalid. */
export const normalizeHex = (input: string): string | null => {
  const value = input.trim().replace(/^#/, '').toLowerCase();

  if (/^[0-9a-f]{3}$/.test(value)) {
    return `#${[...value].map(char => char + char).join('')}`;
  }

  return /^[0-9a-f]{6}$/.test(value) ? `#${value}` : null;
};

const hexToRgb = (hex: string): Rgb => {
  const value = hex.replace('#', '');

  return [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16)) as Rgb;
};

const rgbToHex = (rgb: Rgb) =>
  `#${rgb
    .map(channel =>
      Math.round(clamp(channel, 0, 255))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

export const hexToHsl = (hex: string): Hsl => {
  const [r, g, b] = hexToRgb(hex).map(channel => channel / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  if (delta === 0) {
    return { h: 0, s: 0, l: l * 100 };
  }

  const s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let h: number;

  if (max === r) {
    h = (g - b) / delta + (g < b ? 6 : 0);
  } else if (max === g) {
    h = (b - r) / delta + 2;
  } else {
    h = (r - g) / delta + 4;
  }

  return { h: h * 60, s: s * 100, l: l * 100 };
};

export const hslToHex = ({ h, s, l }: Hsl) => {
  const saturation = clamp(s, 0, 100) / 100;
  const lightness = clamp(l, 0, 100) / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const hue = wrapHue(h) / 60;
  const x = chroma * (1 - Math.abs((hue % 2) - 1));
  const m = lightness - chroma / 2;
  const sector = Math.floor(hue) % 6;
  const [r, g, b]: Rgb = [
    [chroma, x, 0],
    [x, chroma, 0],
    [0, chroma, x],
    [0, x, chroma],
    [x, 0, chroma],
    [chroma, 0, x],
  ][sector] as Rgb;

  return rgbToHex([(r + m) * 255, (g + m) * 255, (b + m) * 255]);
};

/** WCAG relative luminance (0–1). */
export const relativeLuminance = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map(channel => {
    const value = channel / 255;

    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export type CustomPalette = {
  accent: string;
  gradientEndLight: string;
  accent2TextSurface: string;
  accent2TextBackground: string;
  accent2: string;
  accentSoft: string;
  accentDeep: string;
  onAccent: string;
  lineDeep: string;
};

const MAX_ACCENT_2_LUMINANCE = 0.7;

const deriveAccent2 = ({ h, s, l }: Hsl) => {
  const shifted = { h: wrapHue(h + 35), s: Math.min(100, s + 8), l: Math.min(85, l + 8) };
  let hex = hslToHex(shifted);

  while (relativeLuminance(hex) > MAX_ACCENT_2_LUMINANCE && shifted.l > 0) {
    shifted.l -= 1;
    hex = hslToHex(shifted);
  }

  return hex;
};

const LIGHT_BACKGROUND = '#f6f4fb';
const LIGHT_SURFACE = '#ffffff';

const contrastRatio = (a: string, b: string) => {
  const [lighter, darker] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);

  return (lighter + 0.05) / (darker + 0.05);
};

/*
 * Accent-2 as a light-mode text color (docs/SYSTEM-DESIGN.md › Acento-2 como color de texto):
 * accent-2/accent-deep 50/50, darkened (×0.97 per channel) until it reaches `ratio` against `against`.
 * 3:1 on the background is the headline gradient end; 4.5:1 is normal text (links, hovers).
 */
const deriveLightText = (accent2: string, accentDeep: string, against: string, ratio: number) => {
  const a = hexToRgb(accent2);
  const b = hexToRgb(accentDeep);
  let rgb = a.map((channel, index) => (channel + b[index]) / 2) as Rgb;

  while (contrastRatio(rgbToHex(rgb), against) < ratio && rgb.some(channel => channel > 1)) {
    rgb = rgb.map(channel => channel * 0.97) as Rgb;
  }

  return rgbToHex(rgb);
};

/** Derives the palette tokens from the chosen tone. */
export const derivePalette = (input: string): CustomPalette => {
  const accent = normalizeHex(input) ?? '#8b5cf6';
  const hsl = hexToHsl(accent);
  const accent2 = deriveAccent2(hsl);
  const accentDeep = hslToHex({ ...hsl, l: hsl.l - 12 });

  return {
    accent,
    accent2,
    gradientEndLight: deriveLightText(accent2, accentDeep, LIGHT_BACKGROUND, 3),
    accent2TextSurface: deriveLightText(accent2, accentDeep, LIGHT_SURFACE, 4.5),
    accent2TextBackground: deriveLightText(accent2, accentDeep, LIGHT_BACKGROUND, 4.5),
    accentSoft: hslToHex({ ...hsl, l: 82 }),
    accentDeep,
    lineDeep: hslToHex({ h: hsl.h - 15, s: hsl.s, l: Math.max(30, hsl.l - 12) }),
    onAccent: relativeLuminance(accent) > 0.45 ? '#050505' : '#ffffff',
  };
};

const mix = (from: string, to: string, amount: number) => {
  const a = hexToRgb(from);
  const b = hexToRgb(to);

  return rgbToHex(a.map((channel, index) => channel + (b[index] - channel) * amount) as Rgb);
};

/** Six-step preview scale shown in the custom tone popover (display only). */
export const displayScale = (input: string) => {
  const base = normalizeHex(input) ?? '#8b5cf6';
  const { h, s, l } = hexToHsl(base);

  return [
    mix(base, '#ffffff', 0.86),
    mix(base, '#ffffff', 0.59),
    mix(base, '#ffffff', 0.29),
    base,
    hslToHex({ h, s: s * 0.68, l: l - 14 }),
    hslToHex({ h, s: s * 0.62, l: l - 32 }),
  ];
};

export type Hsv = { h: number; s: number; v: number };

export const hsvToHex = ({ h, s, v }: Hsv) => {
  const saturation = clamp(s, 0, 100) / 100;
  const value = clamp(v, 0, 100) / 100;
  const l = value * (1 - saturation / 2);
  const sl = l === 0 || l === 1 ? 0 : (value - l) / Math.min(l, 1 - l);

  return hslToHex({ h, s: sl * 100, l: l * 100 });
};

export const hexToHsv = (hex: string): Hsv => {
  const { h, s, l } = hexToHsl(hex);
  const lightness = l / 100;
  const value = lightness + (s / 100) * Math.min(lightness, 1 - lightness);

  return { h, s: value === 0 ? 0 : 2 * (1 - lightness / value) * 100, v: value * 100 };
};

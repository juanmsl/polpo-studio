/*
 * Line illustration geometry. Formulas and values: docs/LINE-ILLUSTRATIONS.md.
 * Each breakpoint follows its Figma frame (desktop 1440 × 900, tablet 834 × 1112, mobile 390 × 844).
 * Values are in units of that frame; `Frame` maps them to the canvas: positions scale with the canvas
 * size, lengths with √(canvas area / frame area).
 */

export type Point = [number, number];

export type Layout = {
  name: 'desktop' | 'tablet' | 'mobile';
  width: number;
  height: number;
  /** Campo line spacing. */
  spacing: number;
  lensRest: Point;
  lensRadius: number;
  /** Desktop shows the center dot and the coordinates label. */
  ornaments: boolean;
};

export const LAYOUTS: Record<Layout['name'], Layout> = {
  desktop: {
    name: 'desktop',
    width: 1440,
    height: 900,
    spacing: 10,
    lensRest: [1010, 400],
    lensRadius: 46,
    ornaments: true,
  },
  tablet: {
    name: 'tablet',
    width: 834,
    height: 1112,
    spacing: 9,
    lensRest: [600, 330],
    lensRadius: 42,
    ornaments: false,
  },
  mobile: {
    name: 'mobile',
    width: 390,
    height: 844,
    spacing: 8,
    lensRest: [280, 230],
    lensRadius: 33.6,
    ornaments: false,
  },
};

/** Breakpoints match the site layout: mobile < 768 px ≤ tablet < 1024 px ≤ desktop. */
export const layoutFor = (width: number): Layout => {
  if (width < 768) {
    return LAYOUTS.mobile;
  }

  return width < 1024 ? LAYOUTS.tablet : LAYOUTS.desktop;
};

export type Frame = {
  layout: Layout;
  width: number;
  height: number;
  /** Length scale: √(canvas area / frame area). */
  scale: number;
  /** Size relative to the desktop design (lens radius ratio), for sigma, push and step. */
  unit: number;
};

export const createFrame = (width: number, height: number): Frame => {
  const layout = layoutFor(width);

  return {
    layout,
    width,
    height,
    scale: Math.sqrt((width * height) / (layout.width * layout.height)),
    unit: layout.lensRadius / LAYOUTS.desktop.lensRadius,
  };
};

/** Frame position (x, y in the layout's Figma frame) → canvas position. */
export const toCanvas = (frame: Frame, x: number, y: number): Point => [
  (x / frame.layout.width) * frame.width,
  (y / frame.layout.height) * frame.height,
];

/** Canvas position → frame position (for the coordinates label). */
export const toFrame = (frame: Frame, [x, y]: Point): Point => [
  (x / frame.width) * frame.layout.width,
  (y / frame.height) * frame.layout.height,
];

/*
 * ------------------------------------------------------------------
 * Campo (field)
 * ------------------------------------------------------------------
 */

export const FIELD = {
  pointStep: 30,
  sigma: 165,
  push: 120,
  verticalPush: 0.35,
  dotRadius: 3,
};

export type FieldLine = {
  /** Resting x of the line (canvas px). */
  x: number;
  points: Array<Point>;
  /** Max influence of the lens on the line (0–1). */
  closeness: number;
};

/** Vertical lines bending around the lens. `samples` points per line, top to bottom. */
/** The 8 strand points (one per service), 160 px apart in the 1440 px design, as a fraction of the width. */
export const STRAND_POINTS = Array.from({ length: 8 }, (_, index) => (160 + index * 160) / 1440);

/** Part of the way the strands converge by the bottom of the banner (the Servicios band does the rest). */
export const BANNER_GATHER = 0.5;

/**
 * Campo lines. `gather` (0–1, scroll) fades the lens out and bends the lower part of the lines towards the
 * 8 strand points, so the banner flows into the Servicios strands band.
 */
export const fieldLines = (frame: Frame, lens: Point, samples: number, gather = 0): Array<FieldLine> => {
  const spacing = frame.layout.spacing * frame.scale;
  const sigma = FIELD.sigma * frame.unit * frame.scale;
  const push = FIELD.push * frame.unit * frame.scale * (1 - gather);
  const gatherStart = frame.height * (1 - 0.65 * gather);
  const strandXs = STRAND_POINTS.map(point => point * frame.width);
  const top = -20 * frame.scale;
  const bottom = frame.height + 20 * frame.scale;
  const lines: Array<FieldLine> = [];

  for (let x = -spacing; x <= frame.width + spacing; x += spacing) {
    const points: Array<Point> = [];
    let closeness = 0;

    for (let i = 0; i < samples; i++) {
      const y = top + ((bottom - top) * i) / (samples - 1);
      const dx = x - lens[0];
      const dy = y - lens[1];
      const distance = Math.hypot(dx, dy) || 1;
      const influence = Math.exp(-(distance * distance) / (2 * sigma * sigma));

      closeness = Math.max(closeness, influence * (1 - gather));

      let pointX = x + (dx / distance) * push * influence;

      if (gather > 0 && y > gatherStart) {
        const target = strandXs.reduce((closest, point) =>
          Math.abs(point - x) < Math.abs(closest - x) ? point : closest,
        );
        const e = smoothstep(Math.min(1, (y - gatherStart) / Math.max(1, frame.height - gatherStart)));

        pointX += (target - pointX) * e * BANNER_GATHER * gather;
      }

      points.push([pointX, y + (dy / distance) * push * influence * FIELD.verticalPush]);
    }

    lines.push({ x, points, closeness });
  }

  return lines;
};

/** Number of samples matching the design's 30 px step. */
export const fieldSamples = (frame: Frame) =>
  Math.max(12, Math.round((frame.height + 40 * frame.scale) / (FIELD.pointStep * frame.unit * frame.scale)) + 1);

/*
 * ------------------------------------------------------------------
 * Núcleo (core)
 * ------------------------------------------------------------------
 */

export const CORE = {
  contours: 36,
  /** Desktop: R = 330 × 0.92 in a 900 px tall frame; other layouts keep R / min(frame size). */
  radiusRatio: (330 * 0.92) / 900,
  /** Desktop center (1000, 420); other layouts center on their lens rest position. */
  desktopCenter: [1000, 420] as Point,
  samples: 96,
  /** Pull of the contours towards the cursor. */
  cursorPull: 0.12,
};

/** Point of contour `k` at angle `theta`; `time` in ms makes it breathe. */
export const coreCenter = (frame: Frame): Point => {
  const [x, y] = frame.layout.name === 'desktop' ? CORE.desktopCenter : frame.layout.lensRest;

  return toCanvas(frame, x, y);
};

export const coreRadius = (frame: Frame) =>
  CORE.radiusRatio * Math.min(frame.layout.width, frame.layout.height) * frame.scale;

/**
 * Point of contour `k` of a Núcleo centered at `center` with outer radius `radius`.
 * `time` (ms) makes it breathe. Shared by the background and the initial loader.
 */
export const contourPoint = (center: Point, radius: number, k: number, theta: number, time: number): Point => {
  const s = 1 - k / (CORE.contours + 6);
  const ph = k * 0.09 + time / 1400;
  // Center drift: 18 / 12 px for the 304 px desktop core.
  const centerX = center[0] + radius * (18 / 304) * Math.sin(k * 0.25);
  const centerY = center[1] + radius * (12 / 304) * Math.cos(k * 0.2);
  const r =
    radius *
    s *
    (1 +
      0.15 * Math.sin(3 * theta + 3 * ph) +
      0.09 * Math.sin(5 * theta - 2 * ph + 1) +
      0.06 * Math.sin(2 * theta + 4 * ph + 2));

  return [centerX + r * Math.cos(theta), centerY + r * Math.sin(theta) * 0.86];
};

export const corePoint = (frame: Frame, k: number, theta: number, time: number): Point =>
  contourPoint(coreCenter(frame), coreRadius(frame), k, theta, time);

/** Deforms a point towards the cursor with a gaussian falloff. */
export const pullTowards = (frame: Frame, point: Point, target: Point | null): Point => {
  if (!target) {
    return point;
  }

  const sigma = FIELD.sigma * frame.unit * frame.scale;
  const dx = target[0] - point[0];
  const dy = target[1] - point[1];
  const influence = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));

  return [point[0] + dx * CORE.cursorPull * influence, point[1] + dy * CORE.cursorPull * influence];
};

/*
 * ------------------------------------------------------------------
 * Drawing helpers
 * ------------------------------------------------------------------
 */

/**
 * Adds a Catmull-Rom spline through `points` to the current path (as cubic Béziers).
 * `progress` (0–1) draws only the first part of the line, for the entrance animation.
 */
export const traceSpline = (
  context: CanvasRenderingContext2D,
  points: Array<Point>,
  { closed = false, progress = 1 }: { closed?: boolean; progress?: number } = {},
) => {
  const count = points.length;
  const segments = closed ? count : count - 1;
  const visible = segments * Math.min(1, Math.max(0, progress));
  const at = (index: number) =>
    closed ? points[((index % count) + count) % count] : points[Math.min(count - 1, Math.max(0, index))];

  if (visible <= 0) {
    return;
  }

  context.moveTo(points[0][0], points[0][1]);

  for (let i = 0; i < Math.ceil(visible); i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    const fraction = Math.min(1, visible - i);

    if (fraction >= 1) {
      context.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]);
    } else {
      // Split the last Bézier at `fraction` (de Casteljau) so lines grow smoothly.
      const lerp = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const a = lerp(p1, c1, fraction);
      const b = lerp(c1, c2, fraction);
      const c = lerp(c2, p2, fraction);
      const d = lerp(a, b, fraction);
      const e = lerp(b, c, fraction);
      const f = lerp(d, e, fraction);

      context.bezierCurveTo(a[0], a[1], d[0], d[1], f[0], f[1]);
    }
  }
};

/** SVG path ("d") of the same Catmull-Rom spline as traceSpline, for the SVG illustrations. */
export const splinePath = (points: Array<Point>) => {
  const count = points.length;
  const at = (index: number) => points[Math.min(count - 1, Math.max(0, index))];
  const f = (value: number) => value.toFixed(1);
  let d = `M${f(points[0][0])} ${f(points[0][1])}`;

  for (let i = 0; i < count - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];

    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }

  return d;
};

export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** e = t²(3 − 2t) */
export const smoothstep = (t: number) => t * t * (3 - 2 * t);

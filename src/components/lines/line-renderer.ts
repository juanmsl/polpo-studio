import {
  CORE,
  corePoint,
  coreCenter,
  coreRadius,
  createFrame,
  easeInOutCubic,
  FIELD,
  fieldLines,
  fieldSamples,
  pullTowards,
  toCanvas,
  toFrame,
  traceSpline,
  type Frame,
  type Point,
} from './geometry';

export type Rgb = [number, number, number];

export type LinePalette = {
  lineBase: Rgb;
  accent: Rgb;
  accent2: Rgb;
  lineDeep: Rgb;
  accentText: Rgb;
  isDark: boolean;
};

export type LineMode = 'field' | 'core';

const ENTRANCE_MS = 1200;
const ENTRANCE_LINE_MS = 500;
const MORPH_MS = 1200;
const RECOLOR_MS = 600;
const LENS_EASING = 0.12;
const MORPH_SAMPLES = CORE.samples;

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const rgba = ([r, g, b]: Rgb, alpha = 1) => `rgb(${r | 0} ${g | 0} ${b | 0} / ${alpha})`;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const lerpPoint = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const mixPalette = (from: LinePalette, to: LinePalette, t: number): LinePalette => ({
  lineBase: mix(from.lineBase, to.lineBase, t),
  accent: mix(from.accent, to.accent, t),
  accent2: mix(from.accent2, to.accent2, t),
  lineDeep: mix(from.lineDeep, to.lineDeep, t),
  accentText: mix(from.accentText, to.accentText, t),
  isDark: t < 0.5 ? from.isDark : to.isDark,
});

/** Campo color: line-base → accent → accent-2 by closeness to the lens. */
const fieldColor = (palette: LinePalette, closeness: number): Rgb => {
  const t = Math.min(1, closeness * 1.5);

  return t < 0.6
    ? mix(palette.lineBase, palette.accent, t / 0.6)
    : mix(palette.accent, palette.accent2, (t - 0.6) / 0.4);
};

const coreColor = (palette: LinePalette, k: number): Rgb =>
  mix(palette.lineDeep, palette.accent2, k / (CORE.contours - 1));

const coreOpacity = (palette: LinePalette) => (palette.isDark ? 0.78 : 0.7);

/** Canvas renderer for the Campo / Núcleo backgrounds. Framework-agnostic. */
export class LineRenderer {
  private readonly context: CanvasRenderingContext2D;
  private frame: Frame = createFrame(1440, 900);
  private dpr = 1;
  private palette: LinePalette | null = null;
  private recolor: { from: LinePalette; start: number } | null = null;
  private mode: LineMode | null = null;
  private morph: { from: number; to: number; start: number } | null = null;
  private entranceStart: number | null = null;
  private lens: Point = [0, 0];
  private pointer: Point | null = null;
  private drift = false;
  private reducedMotion = false;
  private running = false;
  private rafId = 0;
  private lastTime = 0;
  private gatherSource: (() => number) | null = null;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const context = canvas.getContext('2d');

    if (!context) {
      throw new Error('Canvas 2D is not available');
    }

    this.context = context;
  }

  setSize(width: number, height: number, dpr: number) {
    const restBefore = this.lensRest();
    const layoutBefore = this.frame.layout;

    this.frame = createFrame(width, height);
    this.dpr = dpr;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);

    if ((this.lens[0] === 0 && this.lens[1] === 0) || layoutBefore !== this.frame.layout) {
      this.lens = this.lensRest();
    } else {
      // Keep the lens at the same relative position after a resize.
      const rest = this.lensRest();

      this.lens = [this.lens[0] - restBefore[0] + rest[0], this.lens[1] - restBefore[1] + rest[1]];
    }

    this.requestRender();
  }

  setPalette(palette: LinePalette) {
    const now = performance.now();

    this.recolor = this.palette && !this.reducedMotion ? { from: this.currentPalette(now), start: now } : null;
    this.palette = palette;
    this.requestRender();
  }

  setMode(mode: LineMode) {
    if (this.mode === mode) {
      return;
    }

    if (this.mode && !this.reducedMotion) {
      const now = performance.now();

      // Start from the current state, so switching mid-transition does not jump.
      this.morph = { from: this.coreAmount(now), to: mode === 'core' ? 1 : 0, start: now };
    }

    this.mode = mode;
    this.requestRender();
  }

  playEntrance() {
    this.entranceStart = this.reducedMotion ? null : performance.now();
    this.requestRender();
  }

  setPointer(point: Point | null) {
    this.pointer = this.reducedMotion ? null : point;

    if (point) {
      this.requestRender();
    }
  }

  /** Scroll-driven gathering of the Campo lines into the 8 strands (banner pinned). */
  setGatherSource(source: (() => number) | null) {
    this.gatherSource = source;
  }

  private gather() {
    return this.reducedMotion || !this.gatherSource ? 0 : Math.min(1, Math.max(0, this.gatherSource()));
  }

  setDrift(drift: boolean) {
    this.drift = drift;
  }

  setReducedMotion(reduced: boolean) {
    this.reducedMotion = reduced;

    if (reduced) {
      this.morph = null;
      this.entranceStart = null;
      this.recolor = null;
      this.pointer = null;
      this.lens = this.lensRest();
    }

    this.requestRender();
  }

  /** Starts the animation loop (call when visible). */
  start() {
    if (this.running) {
      return;
    }

    this.running = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  destroy() {
    this.stop();
  }

  private readonly tick = (now: number) => {
    if (!this.running) {
      return;
    }

    const delta = Math.min(64, now - this.lastTime);

    this.lastTime = now;
    this.updateLens(now, delta);
    this.render(now);

    if (this.reducedMotion) {
      // Static illustration: render once per change instead of every frame.
      this.running = false;

      return;
    }

    this.rafId = requestAnimationFrame(this.tick);
  };

  private requestRender() {
    if (this.reducedMotion && !this.running) {
      this.running = true;
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  private lensRest(): Point {
    const [x, y] = this.frame.layout.lensRest;

    return toCanvas(this.frame, x, y);
  }

  private updateLens(now: number, delta: number) {
    const rest = this.lensRest();
    let target: Point = rest;

    if (this.pointer) {
      target = this.pointer;
    } else if (this.drift && !this.reducedMotion) {
      target = [
        rest[0] + Math.sin(now / 2300) * 90 * this.frame.scale,
        rest[1] + Math.cos(now / 3100) * 60 * this.frame.scale,
      ];
    }

    if (this.reducedMotion) {
      this.lens = rest;

      return;
    }

    const easing = 1 - (1 - LENS_EASING) ** (delta / (1000 / 60));

    this.lens = lerpPoint(this.lens, target, easing);
  }

  private currentPalette(now: number): LinePalette {
    const palette = this.palette as LinePalette;

    if (!this.recolor) {
      return palette;
    }

    const t = clamp01((now - this.recolor.start) / RECOLOR_MS);

    if (t >= 1) {
      this.recolor = null;

      return palette;
    }

    return mixPalette(this.recolor.from, palette, easeInOutCubic(t));
  }

  private entranceProgress(now: number, index: number, count: number) {
    if (this.entranceStart === null) {
      return 1;
    }

    const elapsed = now - this.entranceStart;

    if (elapsed >= ENTRANCE_MS) {
      this.entranceStart = null;

      return 1;
    }

    const delay = count > 1 ? (index / (count - 1)) * (ENTRANCE_MS - ENTRANCE_LINE_MS) : 0;

    return easeInOutCubic(clamp01((elapsed - delay) / ENTRANCE_LINE_MS));
  }

  /** 0 = Campo, 1 = Núcleo. */
  private coreAmount(now: number) {
    if (!this.morph) {
      return this.mode === 'core' ? 1 : 0;
    }

    const { from, to, start } = this.morph;
    const t = clamp01((now - start) / MORPH_MS);

    if (t >= 1) {
      this.morph = null;
    }

    return from + (to - from) * easeInOutCubic(t);
  }

  private render(now: number) {
    const { context, frame } = this;

    if (!this.palette || !this.mode) {
      return;
    }

    const palette = this.currentPalette(now);
    const time = this.reducedMotion ? 0 : now;
    // While gathering, Núcleo turns into Campo in the first half of the scroll.
    const amount = this.coreAmount(now) * (1 - Math.min(1, this.gather() * 2));

    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, frame.width, frame.height);
    context.lineCap = 'round';
    context.lineJoin = 'round';

    this.drawGlow(palette, amount);

    if (amount <= 0) {
      this.drawField(now, palette);
      this.drawLens(now, palette, 1 - this.gather());
    } else if (amount >= 1) {
      this.drawCore(now, time, palette);
    } else {
      this.drawMorph(now, time, palette, amount);
      this.drawLens(now, palette, 1 - amount);
    }
  }

  private drawField(now: number, palette: LinePalette) {
    const gather = this.gather();
    const lines = fieldLines(this.frame, this.lens, fieldSamples(this.frame), gather);

    lines.forEach((line, index) => {
      const progress = this.entranceProgress(now, index, lines.length);

      if (progress <= 0) {
        return;
      }

      const color = fieldColor(palette, line.closeness);

      this.context.beginPath();
      traceSpline(this.context, line.points, { progress });

      if (gather > 0) {
        // Gathering: each line fades from its color to the accent towards the bottom, like the strands band.
        const gradient = this.context.createLinearGradient(0, 0, 0, this.frame.height);

        gradient.addColorStop(0, rgba(color));
        gradient.addColorStop(1, rgba(mix(color, palette.accent, gather)));
        this.context.strokeStyle = gradient;
      } else {
        this.context.strokeStyle = rgba(color);
      }

      this.context.lineWidth = 0.6 + line.closeness * 0.7 + 0.2 * gather;
      this.context.stroke();
    });
  }

  private drawCore(now: number, time: number, palette: LinePalette) {
    const { context, frame } = this;
    const opacity = coreOpacity(palette);

    for (let k = 0; k < CORE.contours; k++) {
      const progress = this.entranceProgress(now, k, CORE.contours);

      if (progress <= 0) {
        continue;
      }

      const points: Array<Point> = [];

      for (let i = 0; i < CORE.samples; i++) {
        const theta = (i / CORE.samples) * Math.PI * 2;

        points.push(pullTowards(frame, corePoint(frame, k, theta, time), this.pointer));
      }

      context.beginPath();
      traceSpline(context, points, { closed: true, progress });
      context.strokeStyle = rgba(coreColor(palette, k), opacity);
      context.lineWidth = 0.9;
      context.stroke();
    }
  }

  /** Straight Campo lines bend and close into Núcleo contours (and back). */
  private drawMorph(now: number, time: number, palette: LinePalette, amount: number) {
    const { context, frame } = this;
    const lines = fieldLines(frame, this.lens, MORPH_SAMPLES);
    const [cx] = coreCenter(frame);
    const maxDistance = Math.max(cx, frame.width - cx) || 1;
    const usedContours = new Set<number>();
    const opacity = coreOpacity(palette);

    lines.forEach((line, index) => {
      const progress = this.entranceProgress(now, index, lines.length);
      // Lines far from the core's center become outer contours.
      const k = Math.round((1 - Math.min(1, Math.abs(line.x - cx) / maxDistance)) * (CORE.contours - 1));
      const isPrimary = !usedContours.has(k);
      const direction = line.x < cx ? -1 : 1;
      const points: Array<Point> = [];

      usedContours.add(k);

      for (let i = 0; i < MORPH_SAMPLES; i++) {
        const u = i / (MORPH_SAMPLES - 1);
        const theta = -Math.PI / 2 + direction * u * Math.PI * 2;
        const target = pullTowards(frame, corePoint(frame, k, theta, time), this.pointer);

        points.push(lerpPoint(line.points[i], target, amount));
      }

      // Several field lines share a contour: the extra ones fade out as they converge.
      const alpha = 1 + (opacity - 1) * amount;

      context.beginPath();
      traceSpline(context, points, { progress });
      context.strokeStyle = rgba(
        mix(fieldColor(palette, line.closeness), coreColor(palette, k), amount),
        isPrimary ? alpha : alpha * (1 - amount),
      );
      context.lineWidth = 0.6 + line.closeness * 0.7 * (1 - amount) + 0.3 * amount;
      context.stroke();
    });
  }

  private drawGlow(palette: LinePalette, amount: number) {
    if (amount <= 0) {
      return;
    }

    const { context, frame } = this;
    const [cx, cy] = coreCenter(frame);
    // "Glow núcleo" in Figma: a 460 px circle for a ~304 px core.
    const radius = coreRadius(frame) * (230 / 304);
    const gradient = context.createRadialGradient(cx, cy, 0, cx, cy, radius);

    gradient.addColorStop(0, rgba(palette.accent, (palette.isDark ? 0.22 : 0.12) * amount));
    gradient.addColorStop(1, rgba(palette.accent, 0));
    context.fillStyle = gradient;
    context.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }

  /** Lens ornaments: ring, center dot and the mono coordinates label. */
  private drawLens(now: number, palette: LinePalette, visibility: number) {
    const appear = this.entranceStart === null ? 1 : clamp01((now - this.entranceStart) / ENTRANCE_MS);
    const alpha = visibility * appear;

    if (alpha <= 0) {
      return;
    }

    const { context, frame, lens } = this;
    const radius = frame.layout.lensRadius * frame.scale;
    const color = rgba(palette.accentText, 0.9 * alpha);
    const [labelX, labelY] = toFrame(frame, lens);
    const label = `x ${Math.round(labelX)} · y ${Math.round(labelY)}`;

    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 1;

    context.beginPath();
    context.arc(lens[0], lens[1], radius, 0, Math.PI * 2);
    context.stroke();

    // Tablet and mobile frames show only the ring.
    if (!frame.layout.ornaments) {
      return;
    }

    context.beginPath();
    context.arc(lens[0], lens[1], Math.max(2, FIELD.dotRadius * frame.scale), 0, Math.PI * 2);
    context.fill();

    const lineStart = lens[0] + radius;
    const lineEnd = lineStart + 34 * frame.scale;

    context.beginPath();
    context.moveTo(lineStart, lens[1]);
    context.lineTo(lineEnd, lens[1]);
    context.stroke();

    context.font = `400 ${Math.max(10, Math.round(12 * frame.scale))}px "JetBrains Mono Variable", ui-monospace, monospace`;
    context.textBaseline = 'middle';
    context.fillText(label, lineEnd + 8 * frame.scale, lens[1]);
  }
}

import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { hsvToHex, type Hsv } from '@/theme/color';

type ColorPickerProps = {
  value: Hsv;
  onChange: (value: Hsv) => void;
};

const STEP = 1;
const LARGE_STEP = 10;

const clampPercent = (value: number) => Math.round(Math.min(100, Math.max(0, value)));

/** Saturation/brightness area (2D slider) and hue slider. */
export const ColorPicker = ({ value, onChange }: ColorPickerProps) => {
  const { t } = useTranslation();
  const areaRef = useRef<HTMLDivElement>(null);

  const updateFromPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = areaRef.current?.getBoundingClientRect();

    if (!rect) {
      return;
    }

    onChange({
      ...value,
      s: clampPercent(((event.clientX - rect.left) / rect.width) * 100),
      v: clampPercent(100 - ((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? LARGE_STEP : STEP;
    const moves: Record<string, Partial<Hsv>> = {
      ArrowLeft: { s: value.s - step },
      ArrowRight: { s: value.s + step },
      ArrowUp: { v: value.v + step },
      ArrowDown: { v: value.v - step },
    };
    const move = moves[event.key];

    if (move) {
      event.preventDefault();
      onChange({ ...value, s: clampPercent(move.s ?? value.s), v: clampPercent(move.v ?? value.v) });
    }
  };

  return (
    <div className='grid gap-3.5'>
      <div
        ref={areaRef}
        role='slider'
        tabIndex={0}
        aria-label={t('theme.custom.saturationBrightness')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value.s)}
        aria-valuetext={t('theme.custom.saturationBrightnessValue', {
          saturation: Math.round(value.s),
          brightness: Math.round(value.v),
        })}
        onKeyDown={onKeyDown}
        onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          updateFromPointer(event);
        }}
        onPointerMove={event => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            updateFromPointer(event);
          }
        }}
        className='relative h-35 w-full touch-none cursor-crosshair rounded-md'
        style={{
          backgroundColor: hsvToHex({ h: value.h, s: 100, v: 100 }),
          backgroundImage: 'linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)',
        }}
      >
        <span
          aria-hidden
          className='pointer-events-none absolute size-4 -translate-1/2 rounded-pill border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.3)]'
          style={{ left: `${value.s}%`, top: `${100 - value.v}%` }}
        />
      </div>

      <input
        type='range'
        min={0}
        max={359}
        step={1}
        value={Math.round(value.h)}
        aria-label={t('theme.custom.hue')}
        onChange={event => onChange({ ...value, h: Number(event.target.value) })}
        className='hue-slider'
      />
    </div>
  );
};

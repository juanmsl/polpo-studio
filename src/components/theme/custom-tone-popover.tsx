import { Button } from 'polpo/components';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LuX } from 'react-icons/lu';

import { ColorPicker } from './color-picker';

import { displayScale, hexToHsv, hsvToHex, normalizeHex, type Hsv } from '@/theme/color';
import { PALETTES } from '@/theme/palettes';
import { setCustomColor, useTheme } from '@/theme/preferences';

type CustomTonePopoverProps = {
  id: string;
};

/** Popover to pick a custom tone: saturation/brightness, hue, HEX and the generated scale. */
export const CustomTonePopover = ({ id }: CustomTonePopoverProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const hexId = useId();
  const titleId = useId();
  const [draft, setDraft] = useState<Hsv | null>(null);
  const [hexInput, setHexInput] = useState<string | null>(null);

  const currentAccent =
    theme.palette === 'custom'
      ? theme.customColor
      : (PALETTES.find(palette => palette.id === theme.palette)?.accent ?? PALETTES[0].accent);
  const value = draft ?? hexToHsv(currentAccent ?? PALETTES[0].accent);
  const hex = hsvToHex(value);

  const updateDraft = (next: Hsv) => {
    setDraft(next);
    setHexInput(null);
  };

  const onHexChange = (input: string) => {
    setHexInput(input);
    const normalized = normalizeHex(input);

    if (normalized) {
      setDraft(hexToHsv(normalized));
    }
  };

  const reset = () => {
    setDraft(null);
    setHexInput(null);
  };

  return (
    <div
      id={id}
      popover='auto'
      role='dialog'
      aria-labelledby={titleId}
      onToggle={event => event.newState === 'closed' && reset()}
      className='tone-popover w-71 rounded-lg border border-border bg-surface px-5 pt-[1.125rem] pb-5 text-foreground shadow-[0_20px_40px_rgb(0_0_0/0.35)]'
    >
      <div className='grid gap-3.5'>
        <div className='flex items-center justify-between'>
          <h2 id={titleId} className='m-0 text-[0.875rem] leading-5 font-semibold'>
            {t('theme.custom.title')}
          </h2>
          <button
            type='button'
            popoverTarget={id}
            popoverTargetAction='hide'
            aria-label={t('theme.custom.close')}
            className='touch-target -mr-1 flex size-6 items-center justify-center rounded-pill text-foreground-soft hover:text-foreground'
          >
            <LuX aria-hidden className='size-4' />
          </button>
        </div>

        <ColorPicker value={value} onChange={updateDraft} />

        <div className='flex items-center gap-2.5'>
          <span aria-hidden className='size-7 shrink-0 rounded-pill' style={{ backgroundColor: hex }} />
          <label htmlFor={hexId} className='sr-only'>
            {t('theme.custom.hex')}
          </label>
          <input
            id={hexId}
            value={hexInput ?? hex.toUpperCase()}
            onChange={event => onHexChange(event.target.value)}
            spellCheck={false}
            autoComplete='off'
            maxLength={7}
            className='w-24 rounded-[0.5rem] border border-border bg-foreground/6 px-3 py-2 font-code text-[0.8125rem] text-foreground'
          />
          <Button
            type='button'
            color='primary'
            radius='full'
            size='small'
            popoverTarget={id}
            popoverTargetAction='hide'
            onClick={() => setCustomColor(hex)}
          >
            {t('theme.custom.apply')}
          </Button>
        </div>

        <p className='m-0 font-code text-[0.625rem] tracking-[0.06em] text-foreground-soft uppercase'>
          {t('theme.custom.scale')}
        </p>
        <div aria-hidden className='flex h-5 overflow-hidden rounded-sm'>
          {displayScale(hex).map(step => (
            <span key={step} className='flex-1' style={{ backgroundColor: step }} />
          ))}
        </div>
      </div>
    </div>
  );
};

import { cn } from 'polpo/helpers';
import { LuPlus } from 'react-icons/lu';

import { PALETTES, type PaletteId } from '@/theme/palettes';

const CUSTOM_GRADIENT = 'conic-gradient(from 90deg, #ff3b3b, #ffd23b, #3bff6e, #3bd9ff, #5b3bff, #ff3bd2, #ff3b3b)';

type PaletteSwatchProps = {
  palette: PaletteId;
  isActive: boolean;
  className?: string;
};

/** Visual circle for a palette: accent → accent-2 gradient, or a hue wheel for the custom tone. */
export const PaletteSwatch = ({ palette, isActive, className }: PaletteSwatchProps) => {
  const preset = PALETTES.find(item => item.id === palette);
  const background = preset ? `linear-gradient(135deg, ${preset.accent}, ${preset.accent2})` : CUSTOM_GRADIENT;

  return (
    <span
      aria-hidden
      className={cn(
        'relative flex items-center justify-center rounded-pill',
        isActive && 'outline-2 outline-foreground',
        className,
      )}
      style={{ background }}
    >
      {!preset && <LuPlus className='size-[45%] text-white drop-shadow-[0_0_1px_rgb(0_0_0/0.6)]' />}
    </span>
  );
};

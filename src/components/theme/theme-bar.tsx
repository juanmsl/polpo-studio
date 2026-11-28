import { Tooltip } from 'polpo/components';
import { cn } from 'polpo/helpers';
import { useTranslation } from 'react-i18next';
import { LuAudioLines, LuTarget } from 'react-icons/lu';

import { CustomTonePopover } from './custom-tone-popover';
import { ModeIcon } from './mode-icon';
import { PaletteSwatch } from './palette-swatch';

import { BACKGROUNDS, PALETTES, type Background } from '@/theme/palettes';
import { setBackground, setPalette, toggleColorScheme, useTheme } from '@/theme/preferences';

const CUSTOM_TONE_ID = 'custom-tone-bar';

export const BACKGROUND_ICONS: Record<Background, typeof LuAudioLines> = {
  field: LuAudioLines,
  core: LuTarget,
};

const Divider = () => <span aria-hidden className='h-px w-4 shrink-0 bg-foreground/15' />;

const TooltipLabel = ({ label, hint }: { label: string; hint?: string }) => (
  <span className='flex items-center gap-2 text-[0.8125rem] font-semibold whitespace-nowrap'>
    {label}
    {hint && <span className='font-code font-normal text-foreground-soft'>{hint}</span>}
  </span>
);

/** Desktop theme bar: vertical, centered on the right edge. */
export const ThemeBar = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const toLight = theme.resolvedColorScheme === 'dark';
  const modeLabel = toLight ? t('theme.toLight') : t('theme.toDark');

  return (
    <aside
      aria-label={t('theme.label')}
      className='fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 flex-col items-center rounded-pill border border-border bg-surface/94 px-[7px] pt-[7px] pb-2.5 drop-shadow-[0_12px_16px_rgb(0_0_0/0.25)] lg:flex'
    >
      <Tooltip position='left' content={<TooltipLabel label={modeLabel} hint='T' />}>
        <button
          type='button'
          onClick={toggleColorScheme}
          aria-keyshortcuts='t'
          className='flex size-[34px] items-center justify-center rounded-pill bg-foreground/8 text-foreground'
        >
          <ModeIcon className='size-4' />
          <span className='sr-only scheme-light:hidden'>{t('theme.switchToLight')}</span>
          <span className='sr-only scheme-dark:hidden'>{t('theme.switchToDark')}</span>
        </button>
      </Tooltip>

      <div className='flex flex-col items-center'>
        <span className='py-1.5'>
          <Divider />
        </span>
        {PALETTES.map((palette, index) => {
          const name = t(`theme.palettes.${palette.id}`);

          return (
            <Tooltip
              key={palette.id}
              position='left'
              content={<TooltipLabel label={name} hint={String(index + 1).padStart(2, '0')} />}
            >
              <button
                type='button'
                aria-label={t('theme.paletteLabel', { name })}
                aria-pressed={theme.palette === palette.id}
                onClick={() => setPalette(palette.id)}
                className='flex size-[34px] items-center justify-center rounded-pill'
              >
                <PaletteSwatch palette={palette.id} isActive={theme.palette === palette.id} className='size-[22px]' />
              </button>
            </Tooltip>
          );
        })}
        <span className='py-1.5'>
          <Divider />
        </span>
        <Tooltip position='left' content={<TooltipLabel label={t('theme.palettes.custom')} />}>
          <button
            type='button'
            popoverTarget={CUSTOM_TONE_ID}
            aria-label={t('theme.palettes.custom')}
            aria-pressed={theme.palette === 'custom'}
            className='flex size-[34px] items-center justify-center rounded-pill'
          >
            <PaletteSwatch palette='custom' isActive={theme.palette === 'custom'} className='size-[22px]' />
          </button>
        </Tooltip>
        <CustomTonePopover id={CUSTOM_TONE_ID} />
        <span className='py-1.5'>
          <Divider />
        </span>
      </div>

      <div className='mt-1.5 flex flex-col items-center gap-2'>
        {BACKGROUNDS.map(background => {
          const Icon = BACKGROUND_ICONS[background];
          const name = t(`theme.backgrounds.${background}`);
          const isActive = theme.background === background;

          return (
            <Tooltip
              key={background}
              position='left'
              content={<TooltipLabel label={t('theme.backgroundLabel', { name })} />}
            >
              <button
                type='button'
                aria-label={t('theme.backgroundLabel', { name })}
                aria-pressed={isActive}
                onClick={() => setBackground(background)}
                className={cn(
                  'flex size-[30px] items-center justify-center rounded-pill transition-colors duration-(--duration-fast)',
                  isActive
                    ? 'bg-accent-ui text-on-accent'
                    : 'bg-foreground/6 text-foreground-soft hover:text-foreground',
                )}
              >
                <Icon aria-hidden className='size-3.5' />
              </button>
            </Tooltip>
          );
        })}
      </div>
    </aside>
  );
};

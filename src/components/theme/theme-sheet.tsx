import { cn } from 'polpo/helpers';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { CustomTonePopover } from './custom-tone-popover';
import { PaletteSwatch } from './palette-swatch';

import { BACKGROUNDS, PALETTES } from '@/theme/palettes';
import { setBackground, setColorScheme, setPalette, useTheme, type ColorScheme } from '@/theme/preferences';

const SHEET_ID = 'theme-sheet';
const CUSTOM_TONE_ID = 'custom-tone-sheet';
const COLOR_SCHEMES: Array<ColorScheme> = ['dark', 'light'];

type SegmentedOption = { value: string; label: string; isActive: boolean; onSelect: () => void };

const Segmented = ({ options }: { options: Array<SegmentedOption> }) => (
  <div className='flex w-full gap-1 rounded-pill bg-surface-2 p-1'>
    {options.map(option => (
      <button
        key={option.value}
        type='button'
        aria-pressed={option.isActive}
        onClick={option.onSelect}
        className={cn(
          'flex min-h-10 flex-1 items-center justify-center rounded-pill text-button font-semibold transition-colors duration-(--duration-fast)',
          option.isActive ? 'bg-accent-ui text-on-accent' : 'text-foreground-soft hover:text-foreground',
        )}
      >
        {option.label}
      </button>
    ))}
  </div>
);

const SectionLabel = ({ children, id }: { children: React.ReactNode; id: string }) => (
  <p id={id} className='m-0 font-code text-small tracking-[0.06em] text-foreground-soft uppercase'>
    {children}
  </p>
);

/** Mobile and tablet: floating button that opens the "Personaliza Polpo" bottom sheet. */
export const ThemeSheet = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type='button'
        aria-label={t('theme.open')}
        aria-controls={SHEET_ID}
        onClick={() => dialogRef.current?.showModal()}
        className='fixed right-(--page-gutter) bottom-[4.4375rem] z-30 flex size-13 items-center justify-center rounded-pill border border-border bg-surface shadow-[0_10px_24px_rgb(0_0_0/0.35)] lg:hidden'
      >
        <PaletteSwatch palette='custom' isActive={false} className='size-6 [&>svg]:hidden' />
      </button>

      <dialog
        ref={dialogRef}
        id={SHEET_ID}
        aria-labelledby={`${SHEET_ID}-title`}
        onClick={event => event.target === event.currentTarget && close()}
        className='overlay-dialog is-sheet w-full bg-transparent lg:hidden'
      >
        <div className='flex flex-col items-center gap-[1.375rem] rounded-t-[1.75rem] border border-b-0 border-border bg-surface px-6 pt-3 pb-9 text-foreground'>
          <span aria-hidden className='h-1 w-10 rounded-[4px] bg-foreground-soft' />

          <div className='flex w-full items-center justify-between'>
            <h2 id={`${SHEET_ID}-title`} className='m-0 text-header3 font-semibold'>
              {t('theme.sheet.title')}
            </h2>
            <button
              type='button'
              onClick={close}
              autoFocus
              className='touch-target text-button font-semibold text-accent-text'
            >
              {t('theme.sheet.done')}
            </button>
          </div>

          <section aria-labelledby={`${SHEET_ID}-mode`} className='grid w-full gap-3'>
            <SectionLabel id={`${SHEET_ID}-mode`}>{t('theme.sheet.mode')}</SectionLabel>
            <Segmented
              options={COLOR_SCHEMES.map(scheme => ({
                value: scheme,
                label: `${scheme === 'dark' ? '☾' : '☀'}  ${t(`theme.sheet.${scheme}`)}`,
                isActive: theme.resolvedColorScheme === scheme,
                onSelect: () => setColorScheme(scheme),
              }))}
            />
          </section>

          <section aria-labelledby={`${SHEET_ID}-palette`} className='grid w-full gap-3'>
            <SectionLabel id={`${SHEET_ID}-palette`}>{t('theme.sheet.palette')}</SectionLabel>
            <div className='flex items-center gap-3.5'>
              {PALETTES.map(palette => (
                <button
                  key={palette.id}
                  type='button'
                  aria-label={t('theme.paletteLabel', { name: t(`theme.palettes.${palette.id}`) })}
                  aria-pressed={theme.palette === palette.id}
                  onClick={() => setPalette(palette.id)}
                  className='touch-target rounded-pill'
                >
                  <PaletteSwatch palette={palette.id} isActive={theme.palette === palette.id} className='size-10' />
                </button>
              ))}
              <button
                type='button'
                popoverTarget={CUSTOM_TONE_ID}
                aria-label={t('theme.palettes.custom')}
                aria-pressed={theme.palette === 'custom'}
                className='touch-target rounded-pill'
              >
                <PaletteSwatch
                  palette='custom'
                  isActive={theme.palette === 'custom'}
                  className='size-10 [&>svg]:hidden'
                />
              </button>
            </div>
            <CustomTonePopover id={CUSTOM_TONE_ID} />
          </section>

          <section aria-labelledby={`${SHEET_ID}-background`} className='grid w-full gap-3'>
            <SectionLabel id={`${SHEET_ID}-background`}>{t('theme.sheet.background')}</SectionLabel>
            <Segmented
              options={BACKGROUNDS.map(background => ({
                value: background,
                label: t(`theme.backgrounds.${background}`),
                isActive: theme.background === background,
                onSelect: () => setBackground(background),
              }))}
            />
          </section>
        </div>
      </dialog>
    </>
  );
};

import { useId, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

import { useTypingHint } from './use-typing-hint';

import { useLanguage } from '@/hooks/use-language';
import { cn } from '@/lib/cn';
import { getPath } from '@/routes/paths';

type IdeaTerminalProps = {
  /** Ideas typed as the placeholder (and offered as chips). Defaults to the banner suggestions. */
  ideas?: Array<string>;
  /** Chips with the suggestions under the field (banner only). */
  showSuggestions?: boolean;
  /** id of the form, used as the banner anchor. */
  id?: string;
  className?: string;
};

/** "$ polpo iniciar --idea" terminal: a real field; Enter opens the contact page with the idea prefilled. */
export const IdeaTerminal = ({ ideas, showSuggestions = true, id, className }: IdeaTerminalProps) => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const navigate = useNavigate();
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [idea, setIdea] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const bannerSuggestions = useMemo(() => t('hero.suggestions', { returnObjects: true }), [t]);
  const suggestions = ideas ?? bannerSuggestions;
  const hint = useTypingHint(suggestions, idea === '' && !isFocused);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = idea.trim();

    if (!value) {
      inputRef.current?.focus();

      return;
    }

    navigate(`${getPath('contact', language)}?${new URLSearchParams({ idea: value })}`);
  };

  return (
    <div className={cn('flex w-full flex-col gap-2.5 md:gap-[1.375rem] lg:gap-4', className)}>
      <form
        id={id}
        onSubmit={onSubmit}
        className={cn(
          'flex h-13 w-full scroll-mt-40 items-center justify-between gap-3 rounded-md border border-accent-ui bg-surface pr-2 pl-4',
          'md:h-15 md:pr-3.5 md:pl-5 lg:max-w-[37.5rem] lg:border-accent-ui/45',
          'scheme-light:shadow-[0_8px_24px_rgb(77_51_153/0.08)]',
          'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-text',
        )}
      >
        <label
          htmlFor={inputId}
          className='flex min-w-0 flex-1 cursor-text items-center font-code text-[0.875rem] leading-6 md:text-code'
        >
          <span aria-hidden className='shrink-0 text-accent-text'>
            $ <span className='hidden md:inline'>{t('hero.command')} </span>
          </span>
          <span aria-hidden className='text-foreground'>
            &quot;
          </span>
          <input
            ref={inputRef}
            id={inputId}
            name='idea'
            aria-label={t('hero.ideaLabel')}
            value={idea}
            placeholder={hint}
            autoComplete='off'
            enterKeyHint='send'
            onChange={event => setIdea(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className='idea-input truncate bg-transparent text-foreground caret-accent-ui outline-none placeholder:text-foreground'
          />
          <span aria-hidden className='text-foreground'>
            &quot;
          </span>
          {!isFocused && (
            <span
              aria-hidden
              className='terminal-cursor ml-0.5 inline-block h-[1.125rem] w-2 shrink-0 bg-accent-ui md:h-5 md:w-[9px]'
            />
          )}
        </label>

        <button
          type='submit'
          aria-label={t('hero.submitLabel')}
          className={cn(
            'flex shrink-0 items-center justify-center bg-accent-ui text-on-accent transition-colors duration-(--duration-fast) hover:bg-accent-2',
            'size-9 rounded-[0.5rem] text-button font-semibold',
            'md:size-auto md:rounded-sm md:px-3 md:py-1.5 md:font-code md:text-small md:font-medium',
          )}
        >
          <span aria-hidden className='hidden md:inline'>
            {t('hero.submit')}&nbsp;
          </span>
          <span aria-hidden>↵</span>
        </button>
      </form>

      {showSuggestions && (
        <div className='flex items-center gap-2'>
          <span aria-hidden className='hidden shrink-0 font-code text-small text-foreground-soft lg:inline'>
            {t('hero.tryLabel')}
          </span>
          <ul
            aria-label={t('hero.tryLabel')}
            className='-mx-(--page-gutter) flex gap-2 overflow-x-auto px-(--page-gutter) py-2 [scrollbar-width:none] md:mx-0 md:py-0 md:flex-wrap md:overflow-visible md:px-0'
          >
            {suggestions.map(suggestion => {
              const isActive = idea === suggestion;

              return (
                <li key={suggestion} className='shrink-0'>
                  <button
                    type='button'
                    aria-pressed={isActive}
                    onClick={() => {
                      setIdea(suggestion);
                      inputRef.current?.focus();
                    }}
                    className={cn(
                      'touch-target flex rounded-pill border px-3 py-1.5 font-code text-small leading-4 whitespace-nowrap transition-colors duration-(--duration-fast)',
                      isActive
                        ? 'border-accent-ui/70 bg-accent-ui/16 text-accent-text'
                        : 'border-border text-foreground-soft hover:border-foreground/30 hover:text-foreground',
                    )}
                  >
                    {suggestion}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

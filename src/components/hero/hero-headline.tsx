import { Typography } from 'polpo/components';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

const ACCENT_MARKER = '{accent}';

/**
 * "Hagamos real tu próxima idea." Words appear one by one on load.
 * Desktop keeps the Figma line breaks; tablet and mobile wrap naturally.
 */
export const HeroHeadline = ({ id }: { id: string }) => {
  const { t } = useTranslation();
  const lines = t('hero.headlineLines', { returnObjects: true });
  const accent = t('hero.headlineAccent');
  let wordIndex = 0;

  return (
    <Typography
      variant='hero'
      as='h1'
      id={id}
      noPadding
      className='m-0 max-w-[21ch] text-balance lg:max-w-none lg:text-wrap'
    >
      {lines.map((line, lineIndex) => (
        <Fragment key={line}>
          {lineIndex > 0 && ' '}
          <span className='lg:block'>
            {line.split(' ').map((word, index) => {
              const isAccent = word === ACCENT_MARKER;
              const style = { '--word-index': wordIndex++ } as React.CSSProperties;

              return (
                <Fragment key={`${word}-${index}`}>
                  {index > 0 && ' '}
                  <span className='word-reveal' style={style}>
                    {isAccent ? <span className='headline-accent'>{accent}</span> : word}
                  </span>
                </Fragment>
              );
            })}
          </span>
        </Fragment>
      ))}
    </Typography>
  );
};

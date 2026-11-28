import { Typography } from 'polpo/components';
import { Flex } from 'polpo/layouts';
import { Trans, useTranslation } from 'react-i18next';

import { LineBackground } from '@/components/lines/line-background';

import type { RouteHandle } from '@/routes/paths';

export const handle: RouteHandle = { routeId: 'home' };

/*
 * Temporary placeholder while the landing is built section by section.
 * It only exercises the tokens, fonts, i18n and language routing.
 */
const HomePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <title>{t('meta.title')}</title>
      <meta name='description' content={t('meta.description')} />

      <Flex
        tag='main'
        direction='column'
        jc='center'
        gap='1.5rem'
        className='relative isolate min-h-dvh w-full px-(--page-gutter) lg:px-24'
      >
        <LineBackground className='-z-10' />
        <Typography variant='small' noPadding className='text-foreground-soft'>
          {t('hero.path')} <span className='text-accent-text'>●</span> {t('hero.status')}
        </Typography>

        <Typography variant='hero' as='h1' noPadding className='m-0 max-w-[12ch] text-balance'>
          <Trans i18nKey='hero.headline' components={{ accent: <span className='text-accent-text' /> }} />
        </Typography>

        <Typography variant='header4' as='p' noPadding className='max-w-[48ch] text-foreground-soft'>
          {t('hero.body')}
        </Typography>
      </Flex>
    </>
  );
};

export default HomePage;

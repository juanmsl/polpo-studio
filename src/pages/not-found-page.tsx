import { Typography } from 'polpo/components';
import { Flex } from 'polpo/layouts';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { isLanguage } from '@/i18n/config';
import { getPath } from '@/routes/paths';

/* Temporary 404 placeholder; the designed version lives in Figma "08 · Marca y recursos". */
const NotFoundPage = () => {
  const { t, i18n } = useTranslation();
  const language = isLanguage(i18n.language) ? i18n.language : 'es';

  return (
    <>
      <title>{`${t('notFound.eyebrow')} — Polpo Studio`}</title>
      <meta name='robots' content='noindex' />

      <Flex
        tag='main'
        direction='column'
        jc='center'
        gap='1.5rem'
        className='mx-auto min-h-dvh w-full max-w-content px-(--page-gutter)'
      >
        <Typography variant='small' noPadding className='text-accent-text'>
          {t('notFound.eyebrow')}
        </Typography>
        <Typography variant='header1' as='h1' noPadding className='m-0 max-w-[20ch] text-balance'>
          {t('notFound.title')}
        </Typography>
        <Link to={getPath('home', language)} className='inline-flex min-h-11 items-center text-accent-text underline'>
          {t('notFound.backHome')}
        </Link>
      </Flex>
    </>
  );
};

export default NotFoundPage;

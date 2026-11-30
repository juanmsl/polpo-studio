import { Typography } from 'polpo/components';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';

import { LostLine } from '@/components/errors/lost-line';
import { buttonClasses } from '@/components/ui/button-styles';
import { Chip } from '@/components/ui/chip';
import { useLanguage } from '@/hooks/use-language';
import { revealIndex, useReveal } from '@/hooks/use-reveal';
import { getPath, type RouteId } from '@/routes/paths';

/* Ways out, in the order of notFound.paths. */
const PATHS: Array<RouteId> = ['home', 'services', 'projects', 'contact'];

/** 404 (Figma 08 · Páginas de error): a line that escapes the field and gets lost; always with a way out. */
const NotFoundPage = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const ref = useReveal<HTMLDivElement>();
  const labels = t('notFound.paths', { returnObjects: true });
  const email = t('contactSection.direct.email');
  const report = `mailto:${email}?${new URLSearchParams({
    subject: t('notFound.reportSubject'),
    body: t('notFound.reportBody', { url: pathname }),
  })
    .toString()
    .replaceAll('+', '%20')}`;

  return (
    <>
      <title>{`${t('notFound.eyebrow')} — Polpo Studio`}</title>
      <meta name='robots' content='noindex' />

      <main className='relative isolate flex min-h-dvh items-center overflow-hidden'>
        <LostLine className='absolute inset-0 -z-10 size-full opacity-90' />
        <div
          ref={ref}
          data-reveal
          className='flex w-full flex-col items-start gap-5 px-(--page-gutter) pt-28 pb-16 lg:max-w-[46rem] lg:gap-6 lg:pt-40'
        >
          <p
            aria-hidden
            className='error-outline reveal m-0 text-[7.5rem] leading-none font-semibold tracking-[-0.04em] md:text-[10rem] lg:absolute lg:top-[22%] lg:left-[49%] lg:text-[20rem]'
            style={revealIndex(0)}
          >
            404
          </p>
          <p
            className='reveal m-0 font-code text-small leading-4 tracking-[0.06em] text-foreground-soft uppercase'
            style={revealIndex(1)}
          >
            {t('notFound.eyebrow')}
          </p>
          <Typography variant='header1' as='h1' noPadding className='reveal m-0 max-w-[14ch]' style={revealIndex(2)}>
            {t('notFound.title')}
          </Typography>
          <Typography
            variant='body'
            as='p'
            noPadding
            className='reveal m-0 max-w-[35rem] text-foreground-soft md:text-[length:var(--text-header4)] md:leading-(--text-header4--line-height)'
            style={revealIndex(3)}
          >
            {t('notFound.text')}
          </Typography>
          <nav aria-label={t('notFound.pathsLabel')} className='reveal' style={revealIndex(4)}>
            <ul className='flex flex-wrap gap-2'>
              {PATHS.map((routeId, index) => (
                <li key={routeId}>
                  <Link to={getPath(routeId, language)} className='touch-target flex'>
                    <Chip isActive={index === 0}>{labels[index]}</Chip>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div
            className='reveal mt-2 flex w-full flex-col items-start gap-4 md:w-auto md:flex-row md:items-center'
            style={revealIndex(5)}
          >
            <Link to={getPath('home', language)} className={buttonClasses('primary', 'w-full md:w-auto')}>
              {t('notFound.backHome')}
              <span aria-hidden>→</span>
            </Link>
            <a href={report} className={buttonClasses('text')}>
              {t('notFound.report')}
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFoundPage;

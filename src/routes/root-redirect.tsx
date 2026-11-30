import { useEffect } from 'react';

import { FALLBACK_LANGUAGE, getPreferredLanguage, LANGUAGE_STORAGE_KEY, LANGUAGES } from '../i18n/config';
import { absoluteUrl, SITE } from '../seo/site';

/*
 * "/" has no content of its own: it sends the visitor to /es or /en.
 * The inline script redirects before React loads; the effect is a backup.
 */
const REDIRECT_SCRIPT = `(function () {
  if (location.pathname !== '/') return;
  var supported = ${JSON.stringify(LANGUAGES)};
  var language;
  try { language = localStorage.getItem('${LANGUAGE_STORAGE_KEY}'); } catch (error) {}
  if (supported.indexOf(language) === -1) {
    var browser = (navigator.languages || [navigator.language]).map(function (item) {
      return item.split('-')[0].toLowerCase();
    });
    language = browser.filter(function (item) { return supported.indexOf(item) !== -1; })[0] || '${FALLBACK_LANGUAGE}';
  }
  location.replace('/' + language + location.search + location.hash);
})();`;

const RootRedirect = () => {
  useEffect(() => {
    if (location.pathname !== '/') {
      return;
    }

    location.replace(`/${getPreferredLanguage()}${location.search}${location.hash}`);
  }, []);

  return (
    <>
      <title>Polpo Studio</title>
      <meta name='robots' content={SITE.indexable ? 'index, follow' : 'noindex, nofollow'} />
      {LANGUAGES.map(language => (
        <link key={language} rel='alternate' hrefLang={language} href={absoluteUrl(`/${language}`)} />
      ))}
      <link rel='alternate' hrefLang='x-default' href={absoluteUrl('/')} />
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <main className='mx-auto flex min-h-dvh w-full max-w-content items-center gap-6 px-(--page-gutter)'>
        <a href='/es' hrefLang='es' lang='es' className='inline-flex min-h-11 items-center'>
          Español
        </a>
        <a href='/en' hrefLang='en' lang='en' className='inline-flex min-h-11 items-center'>
          English
        </a>
      </main>
    </>
  );
};

export default RootRedirect;

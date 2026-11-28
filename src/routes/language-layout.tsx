import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { Outlet, useLocation } from 'react-router';

import { i18nInstances } from '../i18n';
import { getPathLanguage, LANGUAGE_STORAGE_KEY } from '../i18n/config';

const LanguageLayout = () => {
  const { pathname } = useLocation();
  const language = getPathLanguage(pathname) ?? 'es';

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {}
  }, [language]);

  return (
    <I18nextProvider i18n={i18nInstances[language]}>
      <Outlet />
    </I18nextProvider>
  );
};

export default LanguageLayout;

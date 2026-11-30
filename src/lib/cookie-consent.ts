import { useSyncExternalStore } from 'react';

/*
 * Cookie consent, kept in this browser: 'all' (necessary + measurement) or 'necessary'.
 * Analytics (still to be chosen) must only load when the consent is 'all'.
 */
export type CookieConsent = 'all' | 'necessary';

const STORAGE_KEY = 'polpo:cookies';

/** `isConfiguring`: the notice opens straight in the "Configurar" state (two switches). */
type State = { consent: CookieConsent | null; isOpen: boolean; isConfiguring: boolean };

let state: State = { consent: null, isOpen: false, isConfiguring: false };
let isLoaded = false;
const listeners = new Set<() => void>();

const emit = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach(listener => listener());
};

const load = () => {
  if (isLoaded || typeof window === 'undefined') {
    return;
  }

  isLoaded = true;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const consent = stored === 'all' || stored === 'necessary' ? stored : null;

    state = { consent, isOpen: consent === null, isConfiguring: false };
  } catch {
    state = { consent: null, isOpen: true, isConfiguring: false };
  }
};

const subscribe = (listener: () => void) => {
  load();
  listeners.add(listener);

  return () => listeners.delete(listener);
};

const SERVER_STATE: State = { consent: null, isOpen: false, isConfiguring: false };

/** Consent and whether the notice is open. On the server (prerender) the notice is closed. */
export const useCookieConsent = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER_STATE,
  );

export const saveCookieConsent = (consent: CookieConsent) => {
  try {
    localStorage.setItem(STORAGE_KEY, consent);
  } catch {}

  emit({ consent, isOpen: false });
};

/** Opens the notice again in its "Configurar" state so the visitor can change their choice. */
export const openCookiePreferences = () => emit({ isOpen: true, isConfiguring: true });

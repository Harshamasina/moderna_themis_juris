import { useSyncExternalStore } from 'react';

const CONSENT_KEY = 'mtj-disclaimer-accepted';
const listeners = new Set();
// Storage may be blocked: consent then lasts until the page is reloaded.
let acceptedThisVisit = false;

const readConsent = () => {
  if (acceptedThisVisit) return true;
  try {
    return localStorage.getItem(CONSENT_KEY) === 'yes';
  } catch {
    return false;
  }
};

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const saveConsent = () => {
  acceptedThisVisit = true;
  try {
    localStorage.setItem(CONSENT_KEY, 'yes');
  } catch {
    // Kept for this visit only.
  }
  listeners.forEach((listener) => listener());
};

/** Whether the disclaimer was accepted; null in built HTML, before the browser is asked. */
const useConsent = () => useSyncExternalStore(subscribe, readConsent, () => null);

export default useConsent;

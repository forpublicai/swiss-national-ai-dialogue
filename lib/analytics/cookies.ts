const STORAGE_KEY = "cookie-preferences";
const CONSENT_CHANGE_EVENT = "cookie-consent-change";
const CONSENT_REOPEN_EVENT = "cookie-consent-reopen";

export type ConsentCategory = "analytics" | "marketing";
export type ConsentPrefs = { analytics: boolean; marketing: boolean };

const readPrefs = (): Partial<ConsentPrefs> | null => {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as Partial<ConsentPrefs>;
  } catch {
    return null;
  }
};

const areCookiesEnabled = (category: ConsentCategory): boolean => {
  const prefs = readPrefs();
  if (!prefs) return true;
  return prefs[category] !== false;
};

export const canWeTrackMarketing = () => areCookiesEnabled("marketing");

export const canWeTrackAnalytics = () => areCookiesEnabled("analytics");

export const hasConsentDecision = (): boolean => readPrefs() !== null;

export const getConsentPrefs = (): ConsentPrefs | null => {
  const prefs = readPrefs();
  if (!prefs) return null;
  return {
    analytics: prefs.analytics !== false,
    marketing: prefs.marketing !== false,
  };
};

export const setConsentPrefs = (prefs: ConsentPrefs): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Nowhere to persist the choice, so it can't be remembered across loads.
    // Still notify: the banner dismisses either way, and consent-gated init
    // re-reads (and correctly stays off, since the decision is unreadable).
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT));
};

export const onConsentChange = (cb: () => void): (() => void) => {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  const storageHandler = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener(CONSENT_CHANGE_EVENT, handler);
  window.addEventListener("storage", storageHandler);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, handler);
    window.removeEventListener("storage", storageHandler);
  };
};

export const requestConsentReopen = (): void => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CONSENT_REOPEN_EVENT));
};

export const onConsentReopen = (cb: () => void): (() => void) => {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener(CONSENT_REOPEN_EVENT, handler);
  return () => window.removeEventListener(CONSENT_REOPEN_EVENT, handler);
};

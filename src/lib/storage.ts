/**
 * localStorage that never throws. Storage can be blocked (privacy settings, some in-app browsers),
 * full, or hold data from an older version of the site; none of that may break the page.
 */
export const readStored = <T>(key: string, isValid: (value: unknown) => value is T): T | null => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    if (isValid(parsed)) return parsed;
    window.localStorage.removeItem(key);
  } catch {
    /* blocked or malformed: fall through to the default */
  }
  return null;
};

export const readStoredString = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStored = (key: string, value: unknown): void => {
  try {
    window.localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
  } catch {
    /* blocked or full: the app keeps working, it just won't remember */
  }
};

export const removeStored = (key: string): void => {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
};

export const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
export const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

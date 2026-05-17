const PREFIX = 'fractional:';

export type SubmissionType = 'newsletter' | 'pqq' | 'career' | 'enquiry' | 'contact';

export interface StoredSubmission<T extends Record<string, unknown>> {
  id: string;
  type: SubmissionType;
  data: T;
  createdAt: string;
}

function readAll<T>(key: string): StoredSubmission<T>[] {
  try {
    const raw = localStorage.getItem(`${PREFIX}${key}`);
    return raw ? (JSON.parse(raw) as StoredSubmission<T>[]) : [];
  } catch {
    return [];
  }
}

function writeAll<T>(key: string, items: StoredSubmission<T>[]): void {
  localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(items));
}

export function saveSubmission<T extends Record<string, unknown>>(
  type: SubmissionType,
  data: T,
): StoredSubmission<T> {
  const entry: StoredSubmission<T> = {
    id: crypto.randomUUID(),
    type,
    data,
    createdAt: new Date().toISOString(),
  };
  const existing = readAll<T>(type);
  writeAll(type, [entry, ...existing]);
  return entry;
}

export function getSubmissions<T>(type: SubmissionType): StoredSubmission<T>[] {
  return readAll<T>(type);
}

const COOKIE_CONSENT_KEY = `${PREFIX}cookie-consent`;

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export function getCookiePreferences(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    return raw ? (JSON.parse(raw) as CookiePreferences) : null;
  } catch {
    return null;
  }
}

export function saveCookiePreferences(prefs: CookiePreferences): void {
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(prefs));
}

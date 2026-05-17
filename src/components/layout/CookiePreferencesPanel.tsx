import { useState } from 'react';
import {
  getCookiePreferences,
  saveCookiePreferences,
  type CookiePreferences,
} from '../../lib/storage';

export function CookiePreferencesPanel() {
  const stored = getCookiePreferences();
  const [analytics, setAnalytics] = useState(stored?.analytics ?? false);
  const [marketing, setMarketing] = useState(stored?.marketing ?? false);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    const prefs: CookiePreferences = {
      necessary: true,
      analytics,
      marketing,
    };
    saveCookiePreferences(prefs);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="space-y-4 rounded border border-neutral-200 bg-barr-gray p-6">
      <label className="flex items-center justify-between gap-4">
        <span className="font-serif">Necessary</span>
        <input type="checkbox" checked disabled />
      </label>
      <label className="flex items-center justify-between gap-4">
        <span className="font-serif">Analytics</span>
        <input
          type="checkbox"
          checked={analytics}
          onChange={(e) => setAnalytics(e.target.checked)}
        />
      </label>
      <label className="flex items-center justify-between gap-4">
        <span className="font-serif">Marketing</span>
        <input
          type="checkbox"
          checked={marketing}
          onChange={(e) => setMarketing(e.target.checked)}
        />
      </label>
      <button type="button" onClick={handleSave} className="ghost-btn-dark">
        {saved ? 'Saved' : 'Save preferences'}
      </button>
    </div>
  );
}

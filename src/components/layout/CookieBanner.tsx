import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../data/footer';
import { getCookiePreferences, saveCookiePreferences } from '../../lib/storage';

export function CookieBanner() {
  const [visible, setVisible] = useState(() => getCookiePreferences() === null);

  if (!visible) return null;

  function acceptAll() {
    saveCookiePreferences({ necessary: true, analytics: true, marketing: true });
    setVisible(false);
  }

  function acceptNecessary() {
    saveCookiePreferences({ necessary: true, analytics: false, marketing: false });
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[60] border-t border-neutral-200 bg-white p-6 shadow-lg md:p-8"
    >
      <div className="mx-auto flex max-w-content flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl font-serif text-sm leading-relaxed text-neutral-700 md:text-base">
          We use cookies to improve your experience. See our{' '}
          <Link to={ROUTES.cookiePolicy} className="underline underline-offset-4">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={acceptNecessary} className="ghost-btn-dark">
            Necessary only
          </button>
          <button type="button" onClick={acceptAll} className="ghost-btn-dark">
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}

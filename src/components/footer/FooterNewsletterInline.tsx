import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, ROUTES, SOCIAL_LINKS } from '../../data/footer';
import { saveSubmission } from '../../lib/storage';
import { isValidEmail } from '../../lib/validation';

export function FooterNewsletterInline() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Enter a valid email');
      return;
    }
    if (!consent) {
      setError('Please accept the terms');
      return;
    }

    saveSubmission('newsletter', {
      email: email.trim().toLowerCase(),
      consent: true,
      source: 'footer',
    });
    setSuccess(true);
    setError('');
  }

  if (success) {
    return (
      <p className="font-serif text-sm text-neutral-600">
        Thank you — you are subscribed to the {BRAND.group} newsletter.
      </p>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <p className="font-display text-base text-black">Newsletter</p>

      <form onSubmit={handleSubmit} className="mt-8" noValidate>
        <div className="flex items-center border-b border-neutral-300 pb-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="min-w-0 flex-1 bg-transparent font-serif text-sm text-black outline-none placeholder:text-neutral-400"
            aria-label="Email for newsletter"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="ml-3 font-sans text-lg text-black transition-opacity hover:opacity-50"
          >
            →
          </button>
        </div>
        {error && <p className="mt-2 font-sans text-[10px] text-red-600">{error}</p>}

        <label className="mt-6 flex cursor-pointer items-start gap-2">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span className="font-serif text-[10px] uppercase tracking-wide text-neutral-500">
            I accept the{' '}
            <Link to={ROUTES.privacyPolicy} className="underline underline-offset-2">
              terms
            </Link>
          </span>
        </label>
      </form>

      <div className="mt-auto flex gap-5 pt-12">
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-black transition-opacity hover:opacity-50"
        >
          <InstagramIcon />
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-black transition-opacity hover:opacity-50"
        >
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.6h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.5 4.7 5.8V21h-4v-6.2c0-1.5 0-3.4-2.1-3.4-2.1 0-2.4 1.6-2.4 3.3V21H10V9z" />
    </svg>
  );
}

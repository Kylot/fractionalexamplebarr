import { Link } from 'react-router-dom';
import { CookiePreferencesPanel } from '../components/layout/CookiePreferencesPanel';
import { PageLayout } from '../components/layout/PageLayout';
import { ROUTES } from '../data/footer';

const SECTIONS = [
  {
    title: 'What are cookies?',
    body: 'Cookies are small text files stored on your device when you visit our website. They help us provide core functionality and, with your consent, understand how the site is used.',
  },
  {
    title: 'Necessary cookies',
    body: 'These cookies are essential for the website to function — for example, remembering your cookie preferences. They cannot be switched off.',
  },
  {
    title: 'Analytics cookies',
    body: 'With your permission, we use analytics cookies to understand how visitors interact with our site so we can improve content and navigation.',
  },
  {
    title: 'Marketing cookies',
    body: 'These may be set by third parties to deliver relevant content. We only enable them if you opt in via our cookie banner.',
  },
] as const;

export function CookiePolicyPage() {
  return (
    <PageLayout label="Legal" title="Cookie Policy">
      <div className="space-y-10 font-serif text-base leading-relaxed text-neutral-700">
        <p>Last updated: May 2026</p>
        {SECTIONS.map(({ title, body }) => (
          <section key={title}>
            <h2 className="mb-3 font-display text-sm uppercase tracking-wide">
              {title}
            </h2>
            <p>{body}</p>
          </section>
        ))}
        <section>
          <h2 className="mb-4 font-display text-sm uppercase tracking-wide">
            Manage your preferences
          </h2>
          <CookiePreferencesPanel />
        </section>
        <p>
          See also our{' '}
          <Link to={ROUTES.privacyPolicy} className="underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </PageLayout>
  );
}

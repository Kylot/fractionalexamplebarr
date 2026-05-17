import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { ROUTES } from '../data/footer';

const SECTIONS = [
  {
    title: 'Who we are',
    body: 'Fractional (Fractional Group) is a design-led construction company registered in England and Wales. Our registered office is The Old Dairy, Oxfordshire OX14 4RL.',
  },
  {
    title: 'Data we collect',
    body: 'We collect information you provide through forms (enquiries, newsletter sign-up, job applications, PQQ submissions), including name, email, phone and project details. We also store cookie preferences locally on your device.',
  },
  {
    title: 'How we use your data',
    body: 'We use your information to respond to enquiries, process applications, send newsletters you have opted into, and evaluate supplier pre-qualification forms. We do not sell your data to third parties.',
  },
  {
    title: 'Retention',
    body: 'We retain form submissions for as long as necessary to fulfil the purpose for which they were collected, or as required by law. Newsletter data is kept until you unsubscribe.',
  },
  {
    title: 'Your rights',
    body: 'You may request access, correction or deletion of your personal data by contacting info@fractional.build. You may withdraw marketing consent at any time.',
  },
] as const;

export function PrivacyPolicyPage() {
  return (
    <PageLayout label="Legal" title="Privacy Policy">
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
        <p>
          <Link to={ROUTES.cookiePolicy} className="underline underline-offset-4">
            Cookie Policy
          </Link>
        </p>
      </div>
    </PageLayout>
  );
}

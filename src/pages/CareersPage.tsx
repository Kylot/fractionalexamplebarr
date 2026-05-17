import { useState } from 'react';
import { CareerApplicationForm } from '../components/forms/CareerApplicationForm';
import { PageLayout } from '../components/layout/PageLayout';
import { CAREER_ROLES } from '../data/footer';

export function CareersPage() {
  const [activeRole, setActiveRole] = useState<string | null>(null);

  return (
    <PageLayout label="Careers" title="Join Fractional">
      <p className="font-serif text-lg leading-relaxed text-neutral-700">
        We are always interested in hearing from talented people who care about quality,
        collaboration and craft. Explore our current opportunities below.
      </p>
      <ul className="mt-12 space-y-8">
        {CAREER_ROLES.map((role) => (
          <li key={role.id} className="border-b border-neutral-200 pb-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl">{role.title}</h2>
                <p className="mt-1 font-sans text-[10px] uppercase tracking-label text-neutral-500">
                  {role.location} · {role.type}
                </p>
                <p className="mt-4 max-w-xl font-serif leading-relaxed text-neutral-700">
                  {role.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveRole(activeRole === role.id ? null : role.id)}
                className="ghost-btn-dark shrink-0"
              >
                {activeRole === role.id ? 'Close' : 'Apply'}
              </button>
            </div>
            {activeRole === role.id && (
              <CareerApplicationForm roleId={role.id} roleTitle={role.title} />
            )}
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}

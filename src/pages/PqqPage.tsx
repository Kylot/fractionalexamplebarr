import { PqqForm } from '../components/forms/PqqForm';
import { PageLayout } from '../components/layout/PageLayout';

export function PqqPage() {
  return (
    <PageLayout
      label="Subcontractors & Suppliers"
      title="Pre-Qualification Questionnaire"
    >
      <p className="mb-10 font-serif text-lg leading-relaxed text-neutral-700">
        To become an approved supplier or subcontractor with Fractional, please complete the
        form below. All fields marked with an asterisk are required.
      </p>
      <PqqForm />
    </PageLayout>
  );
}

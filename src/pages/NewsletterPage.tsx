import { NewsletterForm } from '../components/forms/NewsletterForm';
import { PageLayout } from '../components/layout/PageLayout';

export function NewsletterPage() {
  return (
    <PageLayout label="Fractional Group Newsletter" title="Stay informed">
      <p className="mb-10 font-serif text-lg leading-relaxed text-neutral-700">
        Receive project news, company updates and insights from across the Fractional Group —
        including Fractional, Fractional Joinery and Fractional Kitchens.
      </p>
      <NewsletterForm />
    </PageLayout>
  );
}

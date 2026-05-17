import { EnquiryForm } from '../components/forms/EnquiryForm';
import { PageLayout } from '../components/layout/PageLayout';

const SERVICES = [
  'Windows and doors — traditional and contemporary',
  'Staircases and internal joinery',
  'Heritage restoration and listed building work',
  'Architectural timber features',
] as const;

export function BarrJoineryPage() {
  return (
    <PageLayout label="Fractional Joinery" title="Precision timber craft">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <p className="font-serif text-lg leading-relaxed text-neutral-700">
            Our in-house joinery workshop supports Fractional projects and accepts bespoke
            commissions. We combine traditional techniques with modern precision for lasting
            results.
          </p>
          <ul className="space-y-3 font-serif text-neutral-800">
            {SERVICES.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-barr-quote">—</span>
                {item}
              </li>
            ))}
          </ul>
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
            alt="Fractional Joinery workshop"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="label-caps mb-6">Discuss your project</p>
          <EnquiryForm source="fractional-joinery" title="joinery" />
        </div>
      </div>
    </PageLayout>
  );
}

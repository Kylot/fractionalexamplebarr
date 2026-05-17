import { EnquiryForm } from '../components/forms/EnquiryForm';
import { PageLayout } from '../components/layout/PageLayout';

const FEATURES = [
  'Bespoke cabinetry designed and made in Oxfordshire',
  'Hand-selected timbers and premium hardware',
  'Full design service from concept to installation',
  'Seamless integration with Fractional construction projects',
] as const;

export function BarrKitchensPage() {
  return (
    <PageLayout label="Fractional Kitchens" title="Bespoke kitchens">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <p className="font-serif text-lg leading-relaxed text-neutral-700">
            Fractional Kitchens creates individually designed kitchen and utility spaces for
            discerning residential clients. Every project is manufactured in our workshop and
            installed by our own team.
          </p>
          <ul className="space-y-3 font-serif text-neutral-800">
            {FEATURES.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-barr-quote">—</span>
                {item}
              </li>
            ))}
          </ul>
          <img
            src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80"
            alt="Bespoke kitchen by Fractional"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="label-caps mb-6">Request a consultation</p>
          <EnquiryForm source="fractional-kitchens" title="kitchens" />
        </div>
      </div>
    </PageLayout>
  );
}

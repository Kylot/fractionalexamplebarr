import { Link } from 'react-router-dom';
import { PageLayout } from '../components/layout/PageLayout';
import { ROUTES } from '../data/footer';

export function AboutPage() {
  return (
    <PageLayout label="About Us" title="Design-led construction">
      <div className="space-y-8 font-serif text-lg leading-relaxed text-neutral-800">
        <p>
          Fractional is a design-led construction company based in Oxfordshire. We build and
          manufacture for clients who share our passion for attention to detail and our belief
          in doing things differently.
        </p>
        <p>
          From heritage restorations to contemporary extensions, our integrated teams bring
          architectural ambition and site discipline together under one roof — including
          Fractional Joinery and Fractional Kitchens.
        </p>
        <h2 className="font-display text-xl uppercase tracking-wide">Our values</h2>
        <ul className="list-inside list-disc space-y-2 text-base">
          <li>Craftsmanship without compromise</li>
          <li>Transparent communication at every stage</li>
          <li>Sustainable, responsible building practices</li>
          <li>Long-term relationships with clients and partners</li>
        </ul>
        <h2 className="font-display text-xl uppercase tracking-wide">Accreditations</h2>
        <p className="text-base">
          CIOB Chartered Building Company · Federation of Master Builders
        </p>
        <p className="text-base">
          <Link to={ROUTES.careers} className="underline underline-offset-4 hover:opacity-70">
            View careers
          </Link>
          {' · '}
          <Link to={ROUTES.contact} className="underline underline-offset-4 hover:opacity-70">
            Contact us
          </Link>
        </p>
      </div>
    </PageLayout>
  );
}

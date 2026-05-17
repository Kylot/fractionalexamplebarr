import { TEAM_ITEMS } from '../../data/content';
import { Container } from '../ui/Container';
import { GridCard } from '../ui/GridCard';

export function TeamSection() {
  return (
    <section className="bg-white py-section-lg">
      <Container className="max-w-3xl text-center">
        <p className="font-sans text-[10px] font-medium uppercase tracking-label">
          Our People
        </p>
        <p className="mt-6 font-serif text-xl leading-relaxed md:text-2xl">
          Exceptional buildings are made by exceptional people. We invest in craft,
          collaboration, and a culture that values doing things properly.
        </p>
      </Container>
      <Container className="mt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {TEAM_ITEMS.map((item) => (
            <article key={item.title} className="group">
              <a href={item.href} className="block">
                <div className="aspect-[3/4] overflow-hidden bg-barr-gray">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 font-sans text-xs font-semibold uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-3 font-sans text-xs leading-relaxed text-neutral-600">
                  {item.body}
                </p>
                <span className="link-caps mt-4 inline-block no-underline">Read More</span>
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

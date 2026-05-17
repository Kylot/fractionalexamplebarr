import { NEWS_ITEMS } from '../../data/content';
import { Container } from '../ui/Container';
import { GridCard } from '../ui/GridCard';
import { SectionLabel } from '../ui/SectionLabel';

export function NewsSection() {
  return (
    <section id="journal" className="bg-white py-section-lg">
      <Container>
        <SectionLabel>News</SectionLabel>
        <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed md:text-xl">
          Stories from across the Fractional Group — our people, projects, and the ideas shaping
          how we build.
        </p>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {NEWS_ITEMS.map((item) => (
            <GridCard
              key={item.title}
              image={item.image}
              imageAlt={item.title}
              title={item.title}
              excerpt={item.excerpt}
              href={item.href}
              imageClassName="aspect-square"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

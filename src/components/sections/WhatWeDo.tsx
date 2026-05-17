import { SERVICES } from '../../data/content';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';

export function WhatWeDo() {
  return (
    <section id="services" className="bg-white py-section-lg">
      <Container>
        <SectionLabel className="mb-12">What We Do</SectionLabel>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {SERVICES.map(({ title, image, href }) => (
            <article key={title} className="group">
              <a href={href} className="block">
                <div className="aspect-[3/4] overflow-hidden bg-barr-gray">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 font-display text-lg md:text-xl">{title}</h3>
                <span className="link-caps mt-4 inline-block no-underline">View More</span>
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

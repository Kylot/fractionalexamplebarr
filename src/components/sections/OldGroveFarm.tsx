import { GhostButton } from '../ui/GhostButton';
import { Container } from '../ui/Container';
import { SectionLabel } from '../ui/SectionLabel';

const FARM_IMAGE =
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80';

export function OldGroveFarm() {
  return (
    <section className="bg-barr-beige py-section-lg">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="text-center lg:text-left">
            <SectionLabel className="lg:text-center">Residential</SectionLabel>
            <h2 className="mt-6 font-display text-3xl uppercase tracking-wide md:text-4xl lg:text-5xl">
              Old Grove Farm
            </h2>
            <p className="mt-6 font-serif text-lg leading-relaxed">
              Restoration and transformation of a 17th-century farmstead.
            </p>
            <div className="mt-10 flex justify-center lg:justify-start">
              <GhostButton href="#" variant="dark">
                Read More
              </GhostButton>
            </div>
          </div>
          <div className="aspect-[16/11] overflow-hidden">
            <img
              src={FARM_IMAGE}
              alt="Old Grove Farm"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

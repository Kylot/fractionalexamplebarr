import { GhostButton } from '../ui/GhostButton';
import { SectionLabel } from '../ui/SectionLabel';

const PROJECT_IMAGE =
  'https://images.unsplash.com/photo-1600607687644-c7171b4243f5?w=1200&q=80';

export function FerryCottage() {
  return (
    <section className="bg-barr-charcoal text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-[560px]">
          <img
            src={PROJECT_IMAGE}
            alt="Ferry Cottage glass extension"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-8 py-16 md:px-16 lg:px-20 lg:py-24">
          <SectionLabel light>Featured Project</SectionLabel>
          <h2 className="heading-display mt-6 text-white">Ferry Cottage</h2>
          <p className="mt-8 max-w-md font-serif text-base leading-relaxed text-white/90 md:text-lg">
            A sensitive restoration and contemporary glass extension to a Grade II listed
            cottage, blending heritage craftsmanship with modern living spaces.
          </p>
          <div className="mt-10">
            <GhostButton href="#" variant="light">
              Read More
            </GhostButton>
          </div>
        </div>
      </div>
    </section>
  );
}

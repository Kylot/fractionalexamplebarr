import { BRAND } from '../../data/footer';
import { HERO_SLIDES } from '../../data/hero';
import { useHeroSlideshow } from '../../hooks/useHeroSlideshow';
import { MenuButton } from '../layout/MenuButton';

interface HeroProps {
  onMenuOpen: () => void;
}

export function Hero({ onMenuOpen }: HeroProps) {
  const { activeIndex, goTo, slideCount } = useHeroSlideshow();

  return (
    <section
      id="home"
      className="relative isolate flex h-screen min-h-[600px] items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fetchPriority={index === 0 ? 'high' : 'low'}
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms] ease-in-out ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/10" aria-hidden />

      <MenuButton
        onClick={onMenuOpen}
        className="absolute left-6 top-8 z-10 md:left-10"
      />

      <h1 className="relative z-10 font-display text-5xl font-normal tracking-brand text-white md:text-7xl lg:text-8xl">
        {BRAND.name}
      </h1>

      <div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Hero slideshow"
      >
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Slide ${index + 1} of ${slideCount}`}
            onClick={() => goTo(index)}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === activeIndex
                ? 'w-10 bg-neutral-800/90'
                : 'w-4 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

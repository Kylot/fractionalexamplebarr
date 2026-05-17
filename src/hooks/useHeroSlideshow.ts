import { useCallback, useEffect, useState } from 'react';
import { HERO_SLIDE_INTERVAL_MS, HERO_SLIDES } from '../data/hero';

export function useHeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = HERO_SLIDES.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    const timer = window.setInterval(goNext, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [goNext]);

  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  return { activeIndex, goTo, slideCount };
}

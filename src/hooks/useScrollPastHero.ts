import { useEffect, useState } from 'react';

export function useScrollPastHero(heroId = 'home') {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0, rootMargin: '-1px 0px 0px 0px' },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  return pastHero;
}

import { NavOverlay } from '../components/layout/NavOverlay';
import { Footer } from '../components/layout/Footer';
import { StickyHeader } from '../components/layout/StickyHeader';
import { FerryCottage } from '../components/sections/FerryCottage';
import { Hero } from '../components/sections/Hero';
import { IntroSection } from '../components/sections/IntroSection';
import { NewsSection } from '../components/sections/NewsSection';
import { OldGroveFarm } from '../components/sections/OldGroveFarm';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { QuoteSection } from '../components/sections/QuoteSection';
import { TeamSection } from '../components/sections/TeamSection';
import { WhatWeDo } from '../components/sections/WhatWeDo';
import { useMenu } from '../hooks/useMenu';

export function HomePage() {
  const { isOpen, open, close } = useMenu();

  return (
    <>
      <StickyHeader onMenuOpen={open} />
      <main>
        <Hero onMenuOpen={open} />
        <IntroSection />
        <WhatWeDo />
        <FerryCottage />
        <NewsSection />
        <TeamSection />
        <QuoteSection />
        <PortfolioSection />
        <OldGroveFarm />
      </main>
      <Footer />
      <NavOverlay isOpen={isOpen} onClose={close} />
    </>
  );
}

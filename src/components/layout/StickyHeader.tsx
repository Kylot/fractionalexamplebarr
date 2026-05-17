import { Link } from 'react-router-dom';
import { BRAND, ROUTES } from '../../data/footer';
import { useScrollPastHero } from '../../hooks/useScrollPastHero';
import { MenuButton } from './MenuButton';

interface StickyHeaderProps {
  onMenuOpen: () => void;
}

export function StickyHeader({ onMenuOpen }: StickyHeaderProps) {
  const visible = useScrollPastHero();

  return (
    <header
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-sm transition-all duration-500 ease-out ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="relative mx-auto flex h-14 max-w-content items-center justify-center px-6 md:h-16 md:px-10">
        <MenuButton
          onClick={onMenuOpen}
          light={false}
          className="absolute left-4 md:left-10"
        />
        <Link
          to={ROUTES.home}
          className="font-display text-xl tracking-brand text-black transition-opacity hover:opacity-60 md:text-2xl"
        >
          {BRAND.name}
        </Link>
      </div>
    </header>
  );
}

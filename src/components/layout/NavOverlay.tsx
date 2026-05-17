import { Link } from 'react-router-dom';
import { NAV_LINKS, CONTACT } from '../../data/content';

interface NavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NavOverlay({ isOpen, onClose }: NavOverlayProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 bg-white transition-opacity duration-500 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="flex h-full flex-col px-8 py-10 md:px-16 lg:px-24">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="mb-12 self-start font-serif text-2xl transition-opacity hover:opacity-60"
        >
          ×
        </button>

        <nav className="flex flex-1 flex-col justify-center">
          <ul className="space-y-2 md:space-y-3">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link
                  to={href}
                  onClick={onClose}
                  className="font-display text-3xl text-black transition-opacity hover:opacity-60 md:text-4xl lg:text-5xl"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-1 -translate-x-1/2 -translate-y-1/2 bg-barr-accent"
          aria-hidden
        />

        <address className="mt-auto not-italic">
          <p className="max-w-xs font-serif text-xs leading-relaxed text-neutral-600">
            {CONTACT.address}
            <br />
            <a href={`mailto:${CONTACT.email}`} className="hover:opacity-70">
              {CONTACT.email}
            </a>
            <br />
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="hover:opacity-70">
              {CONTACT.phone}
            </a>
          </p>
        </address>
      </div>
    </div>
  );
}

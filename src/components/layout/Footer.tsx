import { Link } from 'react-router-dom';
import { BRAND, FOOTER_COLUMNS, ROUTES, WHATSAPP_HREF, WHATSAPP_MESSAGE } from '../../data/footer';
import { FooterNewsletterInline } from '../footer/FooterNewsletterInline';
import { Container } from '../ui/Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative bg-[#F9F9F9] text-black">
      <div className="border-b border-neutral-200 py-16 md:py-24 lg:py-28">
        <Container>
          <Link
            to={ROUTES.home}
            className="block text-center font-sans text-[clamp(3.5rem,14vw,11rem)] font-bold lowercase leading-none tracking-tight text-black transition-opacity hover:opacity-70"
          >
            {BRAND.wordmark}
          </Link>
        </Container>
      </div>

      <div className="border-b border-neutral-200">
        <Container className="px-0 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-[minmax(280px,1fr)_2fr]">
            <div className="border-b border-neutral-200 px-6 py-12 md:px-10 lg:border-b-0 lg:border-r lg:py-16 lg:pr-16">
              <FooterNewsletterInline />
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-6 py-12 sm:grid-cols-4 md:px-10 lg:py-16 lg:pl-16">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <p className="font-display text-sm text-black">{column.title}</p>
                  <ul className="mt-5 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="font-serif text-sm text-neutral-700 transition-opacity hover:text-black hover:opacity-80"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container className="flex items-center justify-between px-6 py-6 md:px-10 lg:px-16">
        <p className="font-serif text-[10px] uppercase tracking-wide text-black">
          Copyright {BRAND.legal} {year}
        </p>
      </Container>

      <a
        href={`${WHATSAPP_HREF}?text=${WHATSAPP_MESSAGE}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-1 ring-[#25D366]/30 transition-transform hover:scale-105 hover:bg-[#20BD5A]"
      >
        <WhatsAppIcon />
      </a>
    </footer>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

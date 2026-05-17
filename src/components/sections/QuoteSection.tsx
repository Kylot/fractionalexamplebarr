const QUOTE_IMAGE =
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1400&q=80';

export function QuoteSection() {
  return (
    <section className="relative overflow-hidden bg-barr-quote py-section-lg">
      <div className="relative z-10 mx-auto max-w-3xl px-8 text-center md:px-16">
        <blockquote className="font-serif text-2xl italic leading-relaxed text-white md:text-3xl lg:text-4xl">
          &ldquo;We believe that the best buildings are those that respect their context
          while pushing boundaries — quietly, thoughtfully, and with conviction.&rdquo;
        </blockquote>
        <cite className="mt-8 block font-serif text-sm not-italic text-white/80 md:text-base">
          — Fractional
        </cite>
      </div>
      <img
        src={QUOTE_IMAGE}
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute -right-8 top-1/2 hidden h-[120%] w-[55%] -translate-y-1/2 object-cover object-left lg:block"
      />
    </section>
  );
}

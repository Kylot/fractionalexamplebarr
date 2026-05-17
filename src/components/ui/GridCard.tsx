interface GridCardProps {
  image: string;
  imageAlt: string;
  title: string;
  excerpt?: string;
  href?: string;
  imageClassName?: string;
}

export function GridCard({
  image,
  imageAlt,
  title,
  excerpt,
  href = '#',
  imageClassName = 'aspect-[3/4]',
}: GridCardProps) {
  return (
    <article className="group">
      <a href={href} className="block">
        <div className={`overflow-hidden bg-barr-gray ${imageClassName}`}>
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <h3 className="mt-5 font-display text-lg md:text-xl">{title}</h3>
        {excerpt && (
          <p className="mt-3 text-sm leading-relaxed text-neutral-700 md:text-base">{excerpt}</p>
        )}
        <span className="link-caps mt-4 inline-block no-underline">View More</span>
      </a>
    </article>
  );
}

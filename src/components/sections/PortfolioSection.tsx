import { PORTFOLIO } from '../../data/content';
import { Container } from '../ui/Container';

export function PortfolioSection() {
  return (
    <section id="projects" className="bg-white py-section-lg">
      <Container>
        <p className="text-center font-sans text-[10px] font-medium uppercase tracking-label">
          Selected Projects
        </p>
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-6">
          {PORTFOLIO.map((project, index) => {
            const isLandscape = project.aspect === 'landscape';
            return (
              <article
                key={project.title}
                className={
                  isLandscape
                    ? 'lg:col-span-6'
                    : index === 1
                      ? 'lg:col-span-3'
                      : 'lg:col-span-3'
                }
              >
                <a href={project.href} className="group block">
                  <div
                    className={`overflow-hidden bg-barr-gray ${
                      isLandscape ? 'aspect-[16/10]' : 'aspect-[3/4]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl">{project.title}</h3>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-label text-neutral-500">
                    {project.subtitle}
                  </p>
                  <span className="link-caps mt-3 inline-block no-underline">View Project</span>
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

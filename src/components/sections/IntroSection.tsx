import { Link } from 'react-router-dom';
import { ROUTES } from '../../data/footer';
import { Container } from '../ui/Container';

export function IntroSection() {
  return (
    <section id="about" className="bg-barr-gray py-section-lg">
      <Container className="max-w-3xl text-center">
        <p className="font-serif text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          A design-led construction company, building and manufacturing for like-minded
          clients and organisations who share our passion for attention to detail, and our
          belief in doing things differently.
        </p>
        <div className="mt-10">
          <Link to={ROUTES.about} className="ghost-btn-dark">
            About Us
          </Link>
        </div>
      </Container>
    </section>
  );
}

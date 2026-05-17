import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { BRAND, ROUTES } from '../../data/footer';
import { Container } from '../ui/Container';

interface PageLayoutProps {
  title: string;
  label?: string;
  children: ReactNode;
}

export function PageLayout({ title, label, children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-neutral-200 py-6">
        <Container className="flex items-center justify-between">
          <Link
            to={ROUTES.home}
            className="font-display text-2xl tracking-brand transition-opacity hover:opacity-60"
          >
            {BRAND.name}
          </Link>
          <Link to={ROUTES.home} className="link-caps no-underline">
            Back to home
          </Link>
        </Container>
      </header>
      <main className="py-section-lg">
        <Container className="max-w-3xl">
          {label && <p className="label-caps mb-4">{label}</p>}
          <h1 className="font-display text-4xl font-normal md:text-5xl">{title}</h1>
          <div className="mt-12">{children}</div>
        </Container>
      </main>
    </div>
  );
}

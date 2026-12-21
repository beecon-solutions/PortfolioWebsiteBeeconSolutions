import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { About } from '../sections/About/About';
import { Process } from '../sections/Process/Process';
import type { Theme } from '../hooks/useTheme';

export function AboutPage({ theme }: { theme: Theme }) {
  return (
    <div className="pt-24">
      <SEO path="/about" />
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          About Beecon Solutions
        </h1>
      </div>
      <About theme={theme} />
      <Process />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-8 text-sm">
          <Link to="/products/quink" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Explore Quink
          </Link>
          <Link to="/team" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Meet the Founding Team
          </Link>
          <Link to="/contact" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}

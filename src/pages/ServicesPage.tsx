import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Expertise } from '../sections/Expertise/Expertise';
import { Process } from '../sections/Process/Process';

export function ServicesPage() {
  return (
    <div className="pt-24">
      <SEO path="/services" />
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Services' }]} />
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Software &amp; Technology Services
        </h1>
      </div>
      <Expertise />
      <Process />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-8 text-sm">
          <Link to="/products/quink" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            See Quink in Action
          </Link>
          <Link to="/blog" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Read Insights &amp; Blog
          </Link>
          <Link to="/contact" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Start a Project Conversation
          </Link>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Contact } from '../sections/Contact/Contact';

export function ContactPage() {
  return (
    <div className="pt-24">
      <SEO path="/contact" />
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Contact Beecon Solutions
        </h1>
      </div>
      <Contact />
      <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-8 text-sm">
          <Link to="/products/quink" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Quink Print Automation
          </Link>
          <Link to="/services" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Software &amp; AI Services
          </Link>
        </div>
      </div>
    </div>
  );
}

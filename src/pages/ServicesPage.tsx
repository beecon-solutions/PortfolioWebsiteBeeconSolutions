import { SEO } from '../components/SEO/SEO';
import { Expertise } from '../sections/Expertise/Expertise';
import { Process } from '../sections/Process/Process';

export function ServicesPage() {
  return (
    <div className="pt-20">
      <SEO path="/services" />
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Software &amp; Technology Services
        </h1>
      </div>
      <Expertise />
      <Process />
    </div>
  );
}

import { SEO } from '../components/SEO/SEO';
import { Contact } from '../sections/Contact/Contact';

export function ContactPage() {
  return (
    <div className="pt-20">
      <SEO path="/contact" />
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Contact Beecon Solutions
        </h1>
      </div>
      <Contact />
    </div>
  );
}

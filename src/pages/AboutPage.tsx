import { SEO } from '../components/SEO/SEO';
import { About } from '../sections/About/About';
import { Process } from '../sections/Process/Process';
import type { Theme } from '../hooks/useTheme';

export function AboutPage({ theme }: { theme: Theme }) {
  return (
    <div className="pt-20">
      <SEO path="/about" />
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          About Beecon Solutions
        </h1>
      </div>
      <About theme={theme} />
      <Process />
    </div>
  );
}

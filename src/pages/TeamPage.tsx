import { SEO } from '../components/SEO/SEO';
import { Team } from '../sections/Team/Team';
import type { Theme } from '../hooks/useTheme';

export function TeamPage({ theme }: { theme: Theme }) {
  return (
    <div className="pt-20">
      <SEO path="/team" />
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Founding Team
        </h1>
      </div>
      <Team theme={theme} />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { Team } from '../sections/Team/Team';
import type { Theme } from '../hooks/useTheme';

export function TeamPage({ theme }: { theme: Theme }) {
  return (
    <div className="pt-24">
      <SEO path="/team" />
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Team' }]} />
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Founding Team
        </h1>
      </div>
      <Team theme={theme} />
      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-8 text-sm">
          <Link to="/about" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            About Beecon Solutions
          </Link>
          <Link to="/contact" className="font-medium text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
            Contact the Team
          </Link>
        </div>
      </div>
    </div>
  );
}

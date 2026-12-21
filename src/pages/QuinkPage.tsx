import { SEO } from '../components/SEO/SEO';
import { Products } from '../sections/Products/Products';
import type { Theme } from '../hooks/useTheme';

export function QuinkPage({ theme }: { theme: Theme }) {
  return (
    <div className="pt-20">
      <SEO path="/products/quink" />
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 lg:px-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Quink Print Automation Platform
        </h1>
      </div>
      <Products theme={theme} />
    </div>
  );
}

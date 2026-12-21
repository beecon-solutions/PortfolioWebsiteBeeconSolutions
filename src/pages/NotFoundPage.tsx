import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[78dvh] items-center px-5 pb-28 pt-28 sm:px-8 lg:px-10">
      <SEO path="/404" />
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center">
          <svg viewBox="0 0 80 80" aria-hidden="true" className="h-full w-full" fill="none">
            <polygon
              points="40,4 72,22 72,58 40,76 8,58 8,22"
              stroke="var(--accent)"
              strokeWidth="2"
              fill="var(--accent-soft)"
            />
            <text
              x="40"
              y="47"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="20"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              404
            </text>
          </svg>
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          The page you are looking for does not exist or may have moved. Head back home or explore
          our work below.
        </p>

        <nav aria-label="Helpful links" className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="hex-btn inline-flex min-h-[48px] items-center justify-center bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Back to Home
          </Link>
          <div className="hex-btn bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
            <Link
              to="/products/quink"
              className="hex-btn inline-flex min-h-[45px] items-center justify-center bg-[var(--bg-page)]/90 px-8 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              Quink
            </Link>
          </div>
          <div className="hex-btn bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
            <Link
              to="/services"
              className="hex-btn inline-flex min-h-[45px] items-center justify-center bg-[var(--bg-page)]/90 px-8 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              Services
            </Link>
          </div>
          <div className="hex-btn bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
            <Link
              to="/contact"
              className="hex-btn inline-flex min-h-[45px] items-center justify-center bg-[var(--bg-page)]/90 px-8 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

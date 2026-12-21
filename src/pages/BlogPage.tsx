import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';

export function BlogPage() {
  return (
    <div className="min-h-[75dvh] px-5 pb-28 pt-28 sm:px-8 lg:px-10">
      <SEO path="/blog" />
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Insights &amp; Blog
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Articles on print automation, software engineering, workflow automation, practical AI, and
          building technology products in Kerala, India.
        </p>

        <div className="mt-14 border-t border-[var(--border-hairline)] pt-10">
          <SectionHeading
            title="Coming Soon"
            description="Our first articles are being prepared. Explore Quink or our services in the meantime."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products/quink"
              className="hex-btn inline-flex min-h-[46px] items-center justify-center bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[var(--accent-hover)]"
            >
              Explore Quink
            </Link>
            <div className="hex-btn bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
              <Link
                to="/services"
                className="hex-btn inline-flex min-h-[43px] items-center justify-center bg-[var(--bg-page)]/90 px-8 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';

export function BlogPage() {
  return (
    <div className="min-h-[75dvh] px-5 pb-28 pt-24 sm:px-8 lg:px-10">
      <SEO path="/blog" />
      <div className="mx-auto max-w-7xl pt-6">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />
        <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Insights &amp; Blog
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Practical writing on print automation, software engineering, workflow automation, applied
          AI, and building a technology startup in Kerala, India.
        </p>

        <div className="mt-14 border-t border-[var(--border-hairline)] pt-10">
          <SectionHeading
            title="Articles Coming Soon"
            description="Our editorial calendar is underway. In the meantime, explore Quink or reach out about a collaboration."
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
            <div className="hex-btn bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
              <Link
                to="/contact"
                className="hex-btn inline-flex min-h-[43px] items-center justify-center bg-[var(--bg-page)]/90 px-8 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

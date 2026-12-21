import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import quinkLogo from '../assets/QuinkLogo.webp';
import { SEO } from '../components/SEO/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs/Breadcrumbs';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { QUINK_CAPABILITIES, QUINK_FAQS, QUINK_HOW_IT_WORKS } from '../data/quinkData';
import { trackEvent } from '../lib/analytics';

export function QuinkPage() {
  return (
    <div className="px-5 pb-28 pt-28 sm:px-8 lg:px-10">
      <SEO path="/products/quink" />

      <div className="mx-auto max-w-7xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/products/quink' },
            { label: 'Quink' },
          ]}
        />

        {/* Hero / Intro */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Quink Print Automation Platform
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Making printing smarter, faster, and more convenient through digital automation.
              Quink connects customers and print shops in one organised online workflow — from
              document upload and payment to real-time tracking and pickup.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                onClick={() => trackEvent('quink_cta_click', { location: 'hero' })}
                className="hex-btn group inline-flex min-h-[48px] items-center justify-center gap-2 bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Ask About Quink
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <div className="hex-btn bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)]">
                <Link
                  to="/services"
                  className="hex-btn inline-flex min-h-[45px] items-center justify-center bg-[var(--bg-page)]/90 px-8 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
                >
                  Our Engineering Services
                </Link>
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="flex h-64 w-full max-w-md items-center justify-center rounded-[24px] bg-white p-10 shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:h-72">
              <img
                src={quinkLogo}
                alt="Quink print automation platform logo"
                width={689}
                height={556}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="max-h-full max-w-full object-contain"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Problem & Solution */}
        <section className="mt-20 grid gap-10 border-t border-[var(--border-hairline)] pt-14 md:grid-cols-2 lg:gap-16">
          <article>
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              The Problem
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Everyday print counters still depend on USB drives, messaging apps, repeated file
              transfers, and manual cash checkout. During peak hours, this creates crowded queues,
              waiting time for customers, misprinted instructions, and heavy manual sorting for
              print shop operators.
            </p>
          </article>

          <article>
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              The Quink Solution
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Quink replaces manual handover with a clean online printing workflow. Customers send
              files, pick print options, pay digitally, and track live status from anywhere. Print
              shops gain automated job queues and multi-printer allocation so orders move smoothly
              to pickup.
            </p>
          </article>
        </section>

        {/* Six Key Capabilities */}
        <section className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <SectionHeading
            title="Six Core Capabilities"
            description="Built for both customers submitting print jobs and print shops managing daily queues."
          />

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {QUINK_CAPABILITIES.map((cap) => (
              <article
                key={cap.title}
                className="border-t border-[var(--border-hairline)] pt-6"
              >
                <div className="flex items-start gap-3">
                  <span className="hex-clip mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[var(--accent-soft)] text-[var(--accent-amber)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <SectionHeading
            title="How Quink Works"
            description="Four straightforward steps from file upload to collection."
          />

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {QUINK_HOW_IT_WORKS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <div className="relative flex h-14 w-14 items-center justify-center">
                  <svg viewBox="0 0 64 64" aria-hidden="true" className="absolute inset-0 h-full w-full" fill="none">
                    <polygon
                      points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                      fill="var(--accent-soft)"
                    />
                  </svg>
                  <span className="tabular-nums relative z-10 font-display text-lg font-bold text-[var(--text-primary)]">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Visible FAQ Section (synced with FAQPage JSON-LD in Phase 4) */}
        <section id="faq" className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <SectionHeading
            title="Frequently Asked Questions"
            description="Practical answers for customers, print shops, and campus institutions."
          />

          <div className="mt-10 max-w-3xl divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {QUINK_FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--accent-amber)] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Related Links & CTA */}
        <section className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[var(--border-hairline)] pt-12 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
              Interested in Quink?
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Explore our{' '}
              <Link to="/services" className="text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
                software &amp; automation services
              </Link>
              , browse{' '}
              <Link to="/blog" className="text-[var(--text-primary)] underline decoration-[var(--accent)] underline-offset-4">
                insights &amp; articles
              </Link>
              , or contact our team directly.
            </p>
          </div>

          <Link
            to="/contact"
            onClick={() => trackEvent('quink_cta_click', { location: 'footer_cta' })}
            className="hex-btn inline-flex min-h-[48px] shrink-0 items-center justify-center bg-[var(--accent)] px-8 py-3 text-sm font-semibold text-[#0B0B0B] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Contact Beecon Solutions
          </Link>
        </section>
      </div>
    </div>
  );
}

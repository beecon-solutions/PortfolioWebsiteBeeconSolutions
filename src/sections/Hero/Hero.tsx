import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { BeeconLogo } from '../../components/BeeconLogo/BeeconLogo';

interface HeroProps {
  theme: Theme;
}

/** Regular pointy-top hexagon SVG points centered at (cx, cy) with circumradius r. */
function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
}

interface HexCell {
  cx: number;
  cy: number;
  filled?: number;
  strokeOpacity: number;
}

function BeehiveBackdrop({ isDark }: { isDark: boolean }) {
  const R = 58;
  const gap = 8;
  const pitchX = Math.sqrt(3) * (R + gap * 0.5);
  const pitchY = 1.5 * (R + gap * 0.5);
  const cx0 = 260;
  const cy0 = 250;

  const coords: Array<{ q: number; r: number; filled?: number; strokeOpacity: number }> = [
    { q: 0, r: 0, filled: isDark ? 0.11 : 0.14, strokeOpacity: 0.55 },
    { q: 1, r: 0, filled: isDark ? 0.06 : 0.08, strokeOpacity: 0.38 },
    { q: -1, r: 0, strokeOpacity: 0.36 },
    { q: 0, r: -1, filled: isDark ? 0.09 : 0.12, strokeOpacity: 0.44 },
    { q: 1, r: -1, strokeOpacity: 0.34 },
    { q: 0, r: 1, strokeOpacity: 0.35 },
    { q: -1, r: 1, filled: isDark ? 0.07 : 0.09, strokeOpacity: 0.4 },
    { q: 2, r: -1, filled: isDark ? 0.14 : 0.18, strokeOpacity: 0.3 },
    { q: 2, r: 0, strokeOpacity: 0.2 },
    { q: -2, r: 1, strokeOpacity: 0.22 },
    { q: -2, r: 0, filled: isDark ? 0.05 : 0.07, strokeOpacity: 0.18 },
    { q: 1, r: -2, strokeOpacity: 0.22 },
    { q: 0, r: -2, strokeOpacity: 0.16 },
    { q: -1, r: 2, strokeOpacity: 0.18 },
    { q: 0, r: 2, filled: isDark ? 0.08 : 0.1, strokeOpacity: 0.24 },
    { q: 1, r: 1, strokeOpacity: 0.2 },
  ];

  const cells: HexCell[] = coords.map(({ q, r, filled, strokeOpacity }) => ({
    cx: cx0 + pitchX * (q + r / 2),
    cy: cy0 + pitchY * r,
    filled,
    strokeOpacity,
  }));

  const strokeHex = isDark ? '#FFD629' : '#B87D00';

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div
        className="absolute h-64 w-64 rounded-full blur-[90px] sm:h-80 sm:w-80"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(255,214,41,0.22) 0%, rgba(249,172,6,0.08) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(255,214,41,0.30) 0%, rgba(249,172,6,0.10) 58%, transparent 78%)',
        }}
      />

      <svg
        viewBox="0 0 520 500"
        className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] lg:h-[510px] lg:w-[510px]"
        fill="none"
      >
        {cells.map((cell, i) => (
          <motion.polygon
            key={i}
            points={hexPoints(cell.cx, cell.cy, R)}
            stroke={strokeHex}
            strokeWidth={i === 0 ? 1.8 : 1.25}
            strokeOpacity={cell.strokeOpacity}
            fill={cell.filled ? '#FFD629' : 'none'}
            fillOpacity={cell.filled ?? 0}
            animate={
              cell.filled
                ? {
                    fillOpacity: [cell.filled, cell.filled * 1.55, cell.filled],
                    strokeOpacity: [
                      cell.strokeOpacity,
                      Math.min(0.85, cell.strokeOpacity * 1.35),
                      cell.strokeOpacity,
                    ],
                  }
                : undefined
            }
            transition={
              cell.filled
                ? {
                    duration: 4.5 + (i % 3) * 1.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.25,
                  }
                : undefined
            }
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Single-DOM Hero (exactly one <h1> in document):
 * - Mobile (< lg): sticky logo/honeycomb first; details curtain glides up over it on scroll.
 * - Desktop (lg+): side-by-side 2-column Hero receding subtly as About glides up over it.
 */
export function Hero({ theme }: HeroProps) {
  const isDark = theme === 'dark';
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 780], prefersReduced ? [1, 1] : [1, 0.93]);
  const heroOpacity = useTransform(scrollY, [0, 720], prefersReduced ? [1, 1] : [1, 0.25]);
  const heroY = useTransform(scrollY, [0, 780], prefersReduced ? [0, 0] : [0, -36]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-x-clip lg:sticky lg:top-0 lg:z-0 lg:flex lg:min-h-[100dvh] lg:items-center"
    >
      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
        className="relative z-10 mx-auto w-full max-w-7xl lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10"
      >
        {/* Logo + Honeycomb Block: sticky full-screen first on mobile, right column on desktop */}
        <div className="sticky top-0 z-0 flex min-h-[100dvh] items-center justify-center px-5 pb-16 pt-20 lg:static lg:order-2 lg:col-span-5 lg:min-h-[490px] lg:p-0">
          <div className="relative flex h-[340px] w-full max-w-[360px] items-center justify-center lg:h-[490px] lg:max-w-none">
            <BeehiveBackdrop isDark={isDark} />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex items-center justify-center"
            >
              <BeeconLogo
                theme={theme}
                variant="full"
                fetchPriority="high"
                className="h-48 w-auto drop-shadow-[0_20px_42px_rgba(0,0,0,0.32)] sm:h-56 lg:h-[18.5rem]"
                alt="Beecon Solutions official logo"
              />
            </motion.div>
          </div>
        </div>

        {/* Copy Column (Single semantic <h1>): glides over sticky logo on mobile, left column on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 -mt-[8dvh] flex flex-col items-start rounded-t-[32px] border-t border-[var(--border-hairline)] bg-[var(--bg-page)]/92 px-5 pb-20 pt-10 shadow-[0_-24px_64px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-8 sm:backdrop-blur-xl lg:order-1 lg:col-span-7 lg:mt-0 lg:rounded-none lg:border-t-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none"
        >
          <div className="mx-auto mb-6 flex justify-center lg:hidden" aria-hidden="true">
            <span className="hex-clip h-2.5 w-2.5 bg-[var(--accent)]" />
          </div>

          <h1 className="font-display text-[2.25rem] font-bold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-[4.5rem] lg:leading-[1.03]">
            Building Technology.
            <br />
            Creating Impact.
          </h1>

          <p className="mt-5 max-w-xl text-[0.96rem] leading-relaxed text-[var(--text-secondary)] sm:mt-6 sm:text-lg">
            Beecon Solutions is an emerging technology startup in Kerala, India turning ideas into
            impactful software products — including Quink, our print automation platform — through
            engineering, automation, AI, and UI/UX design.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3.5 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => scrollTo('products')}
              className="hex-btn group inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[var(--accent)] px-9 py-3.5 text-sm font-semibold text-[#0B0B0B] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:w-auto cursor-pointer"
            >
              Explore Our Work
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </button>

            <div className="hex-btn group inline-flex w-full bg-[var(--border-strong)] p-[1.5px] transition-colors hover:bg-[var(--accent)] sm:w-auto">
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="hex-btn inline-flex min-h-[47px] w-full items-center justify-center gap-2 bg-[var(--bg-page)]/90 px-9 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all active:scale-[0.98] sm:w-auto cursor-pointer"
              >
                Let&apos;s Collaborate
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-5 text-xs text-[var(--text-secondary)] sm:mt-10 sm:gap-x-6 sm:pt-6 sm:text-sm">
            <span>{COMPANY_INFO.tagline}</span>
            <span className="hex-clip h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
            <span>{COMPANY_INFO.location}</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

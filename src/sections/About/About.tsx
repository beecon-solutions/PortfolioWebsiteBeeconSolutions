import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import mascotIdea from '../../assets/mascot/mascot-idea.webp';
import { COMPANY_INFO, CORE_PRINCIPLES } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

interface AboutProps {
  theme: Theme;
}

export function About({ theme }: AboutProps) {
  const isDark = theme === 'dark';
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax drift on the mascot (noth.in layered depth)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });
  const mascotY = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [26, -26]);
  const mascotRotate = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [-3, 3]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 scroll-mt-20 py-24 sm:py-28 lg:rounded-t-[40px] lg:border-t lg:border-[var(--border-hairline)] lg:bg-[var(--bg-page)]/86 lg:py-32 lg:shadow-[0_-32px_90px_rgba(0,0,0,0.28)] lg:backdrop-blur-2xl"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Row: Editorial statement left + MascotIdea & tagline right */}
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              title="Technology with Purpose."
              description={COMPANY_INFO.aboutSummary}
            />
            <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-[var(--text-secondary)]">
              Our focus spans software development, product engineering, artificial intelligence,
              automation, and UI/UX design — combining practical craft with an honest focus on
              solving real problems.
            </p>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end justify-between gap-5 lg:col-span-5 lg:justify-end"
          >
            <p className="max-w-[260px] font-display text-lg font-semibold leading-snug tracking-tight text-[var(--text-primary)] sm:text-xl lg:text-right">
              Practical engineering shaped by curiosity and clarity.
            </p>
            <motion.img
              src={mascotIdea}
              alt="Beecon Solutions mascot with a lightbulb idea"
              width={306}
              height={400}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{ y: mascotY, rotate: mascotRotate }}
              className="h-28 w-auto shrink-0 select-none object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.28)] sm:h-36 lg:h-40"
            />
          </motion.div>
        </div>

        {/* Bottom Row: 3 Core Principles in a balanced open 3-column grid */}
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
          {CORE_PRINCIPLES.map((principle, idx) => (
            <motion.article
              key={principle.title}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col pt-7"
            >
              {/* Scroll-drawn architectural top rule + hover accent */}
              <div
                aria-hidden="true"
                className="scroll-draw-x absolute inset-x-0 top-0 h-px bg-[var(--border-hairline)] transition-colors duration-300 group-hover:bg-[var(--accent)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <div className="flex items-center gap-3">
                <span className="hex-clip inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[var(--accent-soft)]">
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      isDark ? 'text-[#FFD629]' : 'text-[#8A5A00]'
                    }`}
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-display text-2xl font-semibold leading-tight text-[var(--text-primary)]">
                  {principle.title}
                </h3>
              </div>

              <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
                {principle.description}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {principle.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

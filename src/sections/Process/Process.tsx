import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import mascotFlying from '../../assets/mascot/mascot-flying.webp';
import { PROCESS_STEPS } from '../../data/siteData';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export function Process() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked timeline draw + mascot glide (noth.in technical sequence)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 40%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });
  const mascotX = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [18, -24]);
  const mascotY = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [18, -18]);
  const mascotTilt = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [4, -4]);

  const step0Scale = useTransform(smoothProgress, [0.05, 0.3], prefersReduced ? [1, 1] : [0, 1]);
  const step1Scale = useTransform(smoothProgress, [0.22, 0.5], prefersReduced ? [1, 1] : [0, 1]);
  const step2Scale = useTransform(smoothProgress, [0.42, 0.72], prefersReduced ? [1, 1] : [0, 1]);
  const step3Scale = useTransform(smoothProgress, [0.62, 0.92], prefersReduced ? [1, 1] : [0, 1]);
  const stepScales = [step0Scale, step1Scale, step2Scale, step3Scale];

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="cv-section relative scroll-mt-20 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            title="How We Build."
            description="A deliberate, repeatable sequence that keeps every product grounded in real needs."
          />
          <motion.img
            src={mascotFlying}
            alt="Beecon Solutions mascot flying"
            width={356}
            height={400}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ x: mascotX, y: mascotY, rotate: mascotTilt }}
            className="h-28 w-auto shrink-0 self-end select-none object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.3)] sm:h-36 sm:self-auto lg:h-44"
          />
        </div>

        {/* Open Horizontal Sequence directly on the background with scroll-drawn golden connectors */}
        <div className="relative mt-14 sm:mt-16">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-10">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col"
              >
                {/* Hollow golden hexagon numeral badge */}
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <svg
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <polygon
                      points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                      fill="var(--accent-soft)"
                    />
                  </svg>
                  <span className="tabular-nums relative z-10 font-display text-xl font-bold text-[var(--text-primary)]">
                    {step.number}
                  </span>
                </div>

                {/* Scroll-driven hairline progress bar below numeral */}
                <div className="mt-5 h-[2px] w-full bg-[var(--border-hairline)]" aria-hidden="true">
                  <motion.div
                    style={{ scaleX: stepScales[index] }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-amber)]/40"
                  />
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                  {step.description}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

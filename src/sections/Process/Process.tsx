import { motion } from 'framer-motion';
import mascotFlying from '../../assets/mascot/mascot-flying.webp';
import { PROCESS_STEPS } from '../../data/siteData';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

export function Process() {
  return (
    <section
      id="approach"
      className="relative scroll-mt-20 py-20 sm:py-28 lg:py-32"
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
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-28 w-auto shrink-0 self-end select-none object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.3)] sm:h-36 sm:self-auto lg:h-44"
          />
        </div>

        {/* Open Horizontal Sequence directly on the background with hexagonal honeycomb numerals */}
        <div className="relative mt-14 sm:mt-16">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-10">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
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

                {/* Single clean hairline accent below numeral */}
                <div className="mt-5 h-[2px] w-full bg-[var(--border-hairline)]" aria-hidden="true">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-amber)]/30"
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

import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 ${align === 'center' ? 'max-w-2xl' : 'max-w-xl'} ${alignment} ${className}`}
    >
      {/* Minimal interlocking bee-comb hexagon marker + scroll-drawn hairline */}
      <div className={`flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''}`} aria-hidden="true">
        <span className="flex items-center gap-1.5">
          <span className="hex-clip h-3.5 w-3.5 bg-[var(--accent)]" />
          <span className="hex-clip h-2.5 w-2.5 bg-[var(--accent-amber)]/65" />
          <span className="hex-clip h-2 w-2 bg-[var(--accent)]/35" />
        </span>
        <span className="scroll-draw-x h-px w-10 bg-gradient-to-r from-[var(--accent)] to-transparent" />
      </div>

      {/* Masked editorial line wipe inspired by olhalazarieva.com */}
      <div className="overflow-hidden pb-[0.08em]">
        <motion.h2
          initial={prefersReduced ? false : { y: '104%' }}
          whileInView={{ y: '0%' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]"
        >
          {title}
        </motion.h2>
      </div>

      {description ? (
        <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

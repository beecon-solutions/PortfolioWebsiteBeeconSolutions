import { motion } from 'framer-motion';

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
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 ${align === 'center' ? 'max-w-2xl' : 'max-w-xl'} ${alignment} ${className}`}
    >
      {/* Minimal interlocking bee-comb hexagon marker */}
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="hex-clip h-3.5 w-3.5 bg-[var(--accent)]" />
        <span className="hex-clip h-2.5 w-2.5 bg-[var(--accent-amber)]/65" />
        <span className="hex-clip h-2 w-2 bg-[var(--accent)]/35" />
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

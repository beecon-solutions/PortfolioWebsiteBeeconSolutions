import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Razor-thin industrial scroll progress rail inspired by noth.in.
 * Strictly GPU-composited (scaleX) with spring interpolation and reduced-motion respect.
 */
export function ScrollProgress() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX: smoothScale }}
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-amber)] via-[var(--accent)] to-[#FFE675]"
      />
    </div>
  );
}

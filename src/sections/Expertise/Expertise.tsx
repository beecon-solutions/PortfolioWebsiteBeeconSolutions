import { motion } from 'framer-motion';
import { Brain, Code2, Compass, Layers, Palette, Workflow } from 'lucide-react';
import { EXPERTISE_ITEMS, type ExpertiseItem } from '../../data/siteData';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  const props = { className: 'h-5 w-5', strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (icon) {
    case 'code':
      return <Code2 {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'brain':
      return <Brain {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}

export function Expertise() {
  return (
    <section
      id="expertise"
      className="cv-section relative scroll-mt-20 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Our Areas of Expertise."
            description="Disciplines we combine to turn ideas into dependable digital products and practical workflows."
          />
          <p className="max-w-xs text-sm text-[var(--text-secondary)] lg:text-right">
            Focused on craft, usability, and long-term maintainability across every build.
          </p>
        </div>

        {/* Open borderless editorial grid — directly on the background */}
        <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col pt-7"
            >
              {/* Scroll-drawn architectural top rule */}
              <div
                aria-hidden="true"
                className="scroll-draw-x absolute inset-x-0 top-0 h-px bg-[var(--border-hairline)] transition-colors duration-300 group-hover:bg-[var(--accent)]"
              />
              {/* Subtle expanding gold hairline on hover */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-[2px] origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div className="relative flex h-12 w-12 items-center justify-center text-[var(--accent-amber)] transition-transform duration-300 group-hover:scale-105">
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <polygon
                    points="24,2 43,13 43,35 24,46 5,35 5,13"
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    fill="var(--accent-soft)"
                    className="transition-all duration-300 group-hover:stroke-opacity-100"
                  />
                </svg>
                <span className="relative z-10">
                  <ExpertiseIcon icon={item.icon} />
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[var(--text-tertiary)] transition-colors duration-300 group-hover:text-[var(--text-primary)]">
                <span
                  className="hex-clip h-2 w-2 bg-[var(--accent)] opacity-75 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span>{item.focusArea}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

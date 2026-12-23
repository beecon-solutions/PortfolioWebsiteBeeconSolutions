import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import quinkLogo from '../../assets/QuinkLogo.webp';
import mascotLaptop from '../../assets/mascot/mascot-laptop.webp';
import { COMING_SOON_PROJECT, PROJECTS, type ProjectItem } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import AccordionGallery, {
  type AccordionGalleryItem,
} from '../../components/AccordionGallery/AccordionGallery';

interface ProductsProps {
  theme: Theme;
}

const DEFAULT_COVER_BY_ID: Record<string, string> = {
  quink: quinkLogo,
  'coming-soon': mascotLaptop,
};

export function Products({ theme }: ProductsProps) {
  const isDark = theme === 'dark';

  // Always append the Coming Soon card after all active projects
  const allProjects: ProjectItem[] = [...PROJECTS, COMING_SOON_PROJECT];

  const scrollToContact = (e: React.MouseEvent) => {
    e.stopPropagation();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const galleryItems: AccordionGalleryItem[] = allProjects.map((project) => {
    const coverImage =
      project.image ?? DEFAULT_COVER_BY_ID[project.id] ?? mascotLaptop;

    const isQuink = project.id === 'quink';
    const isComingSoon = Boolean(project.isComingSoon);
    const isContained = isQuink || isComingSoon;

    return {
      image: coverImage,
      imageWidth: project.imageWidth,
      imageHeight: project.imageHeight,
      imageFit: isContained ? 'contain' : 'cover',
      cardBg: isQuink ? '#FFFFFF' : isComingSoon ? (isDark ? '#151411' : '#FAF7EE') : '#0b0b0c',
      alt: project.imageAlt || project.name,
      label: project.name,
      backContent: (
        <div
          className={`flex h-full min-h-full w-full flex-col justify-between p-5 sm:p-9 lg:p-10 ${
            isDark
              ? 'bg-gradient-to-br from-[#161511] via-[#0C0C0C] to-[#1A1508] text-white'
              : 'bg-gradient-to-br from-[#FFFFFF] via-[#FAF9F5] to-[#FFF4CC] text-[#0B0B0B]'
          }`}
        >
          {/* Back Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {isQuink ? (
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                  <img
                    src={coverImage}
                    alt={`${project.name} logo`}
                    width={project.imageWidth ?? 689}
                    height={project.imageHeight ?? 556}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                    draggable={false}
                  />
                </span>
              ) : isComingSoon ? (
                <img
                  src={mascotLaptop}
                  alt="Beecon Solutions mascot with laptop"
                  width={409}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-auto shrink-0 object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.3)]"
                  draggable={false}
                />
              ) : null}
              <div>
                <p
                  className={`text-xs font-medium ${
                    isDark ? 'text-[#FFD629]' : 'text-[#8A5A00]'
                  }`}
                >
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {project.name}
                </h3>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`hex-clip inline-flex h-10 w-10 shrink-0 items-center justify-center ${
                isDark
                  ? 'bg-white/10 text-white/80'
                  : 'bg-black/8 text-black/70'
              }`}
            >
              <RotateCcw className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>

          {/* Back Content Body */}
          <div className="my-auto py-5">
            <p
              className={`text-base font-medium leading-snug ${
                isDark ? 'text-white' : 'text-[#0B0B0B]'
              }`}
            >
              {project.summary}
            </p>
            <p
              className={`mt-2.5 max-w-xl text-sm leading-relaxed ${
                isDark ? 'text-white/75' : 'text-[#404040]'
              }`}
            >
              {project.description}
            </p>

            {/* Key Capabilities / Focus Areas */}
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {project.capabilities.map((cap) => (
                <li
                  key={cap}
                  className={`flex items-center gap-2.5 text-sm ${
                    isDark ? 'text-white/90' : 'text-[#1F1F1F]'
                  }`}
                >
                  <Check
                    className={`h-4 w-4 shrink-0 ${
                      isDark ? 'text-[#FFD629]' : 'text-[#8A5A00]'
                    }`}
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Back Footer */}
          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-t pt-4 text-xs ${
              isDark ? 'border-white/12 text-white/60' : 'border-black/10 text-[#666666]'
            }`}
          >
            {isComingSoon ? (
              <button
                type="button"
                data-ag-interactive=""
                onClick={scrollToContact}
                className="hex-btn-sm inline-flex items-center gap-1.5 bg-[#FFD629] px-6 py-2.5 text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFE05C] cursor-pointer"
              >
                Discuss an Idea
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              </button>
            ) : project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                data-ag-interactive=""
                onClick={(e) => e.stopPropagation()}
                className="hex-btn-sm inline-flex items-center gap-1.5 bg-[#FFD629] px-6 py-2.5 text-xs font-semibold text-[#0B0B0B] transition-colors hover:bg-[#FFE05C]"
              >
                Visit Project
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              </a>
            ) : (
              <span>{project.category}</span>
            )}
          </div>
        </div>
      ),
    };
  });

  // Balanced expansion ratio whether there are 2 cards or many future projects
  const expandRatio = allProjects.length === 2 ? 0.62 : 0.52;

  return (
    <section
      id="products"
      className="cv-section relative scroll-mt-20 overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Projects."
            description="Products and initiatives engineered to replace everyday friction with practical digital solutions."
          />
        </div>

        {/* Full-bleed Project AccordionGallery directly on the background (CSS scroll-driven entrance) */}
        <div className="scroll-reveal-view mt-12">
          <AccordionGallery
            items={galleryItems}
            defaultIndex={0}
            expandRatio={expandRatio}
            trigger="hover"
            accentColor="#FFD629"
            overlayColor="#0b0b0c"
            textColor="#ffffff"
            grayscale={false}
            showLabels
            flipOnClick
            duration={0.6}
            ease="power3.out"
            parallax={0.45}
            tilt={6}
            stagger={0.05}
            height={470}
            gap={12}
            radius={18}
            orientation="horizontal"
          />
        </div>
      </div>
    </section>
  );
}

'use client';

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { gsap } from 'gsap';

export interface AccordionGalleryItem {
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFit?: 'cover' | 'contain';
  cardBg?: string;
  visual?: ReactNode;
  backContent?: ReactNode;
  label?: string;
  link?: string;
  alt?: string;
}

export interface AccordionGalleryProps {
  items?: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: 'horizontal' | 'vertical';
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: 'hover' | 'click';
  showLabels?: boolean;
  grayscale?: boolean;
  flipOnClick?: boolean;
  className?: string;
}

const AccordionGallery = ({
  items = [],
  defaultIndex = 0,
  accentColor = '#FFD629',
  overlayColor = '#0b0b0c',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  flipOnClick = true,
  className = '',
}: AccordionGalleryProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const flipperRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLElement | null)[]>([]);
  const barRefs = useRef<(HTMLElement | null)[]>([]);
  const textRefs = useRef<(HTMLElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const flipTlRef = useRef<(gsap.core.Tween | null)[]>([]);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);

  const vertical = orientation === 'vertical';
  const count = items.length;
  const safeDefault = count > 0 ? Math.min(Math.max(defaultIndex, 0), count - 1) : 0;
  const [active, setActive] = useState(safeDefault);
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const overlayBg = `linear-gradient(180deg, transparent 42%, color-mix(in srgb, ${overlayColor} 82%, transparent) 100%), color-mix(in srgb, ${overlayColor} calc(var(--ag-dim, 0.35) * 100%), transparent)`;

  // Accordion expand / collapse / tilt layout animation
  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const isDesktop =
        typeof window !== 'undefined' && window.matchMedia('(min-width: 721px)').matches;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const isFlipped = i === flippedIndex;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];

        // Keep active / flipped card dead flat for clean readability; simplify tilt on mobile
        const rot = !isDesktop || isActive || isFlipped ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        tl.to(panel, { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease }, 0);

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--ag-gray': gray,
              '--ag-dim': isActive ? 0 : 0.42,
              '--ag-sub': isActive ? 1 : 0,
              duration: dur,
              ease,
            },
            0
          );
        }

        if (showLabels && bar && text) {
          if (isActive && !isFlipped) {
            tl.to(
              [bar, text],
              { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger },
              0
            );
          } else {
            tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.55, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      flippedIndex,
      count,
      expandRatio,
      duration,
      ease,
      vertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced,
    ]
  );

  // Per-card 3D flip animation (only the selected card flips!)
  useEffect(() => {
    const flipDur = prefersReduced ? 0 : 0.72;
    flipperRefs.current.forEach((flipper, i) => {
      if (!flipper) return;
      const shouldFlip = i === flippedIndex;
      flipTlRef.current[i]?.kill();
      flipTlRef.current[i] = gsap.to(flipper, {
        rotateY: shouldFlip ? 180 : 0,
        duration: flipDur,
        ease: 'power3.inOut',
        transformPerspective: 1400,
        onStart: () => {
          flipper.style.willChange = 'transform';
        },
        onComplete: () => {
          flipper.style.willChange = 'auto';
        },
      });
    });
  }, [flippedIndex, prefersReduced]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      mediaSizeRef.current = size;
      el.style.setProperty('--ag-media-size', `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyLayout, gap, count, expandRatio, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
      flipTlRef.current.forEach((tw) => tw?.kill());
    },
    []
  );

  const handleEnter = (i: number) => {
    // Do not accidentally yank focus away while the user is reading a flipped card's back face
    if (trigger === 'hover' && flippedIndex === null) {
      setActive(i);
    }
  };

  const handleClick = (i: number, e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    // Allow interactive links/buttons inside the flipped back face to work without re-flipping
    if (target?.closest('[data-ag-interactive]')) {
      return;
    }

    if (i !== active) {
      e.preventDefault();
      setFlippedIndex(null);
      setActive(i);
      return;
    }

    if (flipOnClick && items[i]?.backContent) {
      e.preventDefault();
      setFlippedIndex((prev) => (prev === i ? null : i));
    }
  };

  const handleKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === 'Escape' && flippedIndex !== null) {
      e.preventDefault();
      setFlippedIndex(null);
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-ag-interactive]')) return;
      e.preventDefault();
      if (i !== active) {
        setFlippedIndex(null);
        setActive(i);
      } else if (flipOnClick && items[i]?.backContent) {
        setFlippedIndex((prev) => (prev === i ? null : i));
      }
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setFlippedIndex(null);
      const next = (i + 1) % count;
      setActive(next);
      panelRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setFlippedIndex(null);
      const prev = (i - 1 + count) % count;
      setActive(prev);
      panelRefs.current[prev]?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      className={`flex ${
        vertical ? 'flex-col' : 'flex-row'
      } w-full max-w-full [perspective:1500px] max-[720px]:!flex-col max-[720px]:!h-auto max-[720px]:[perspective:1200px] ${className}`}
      style={{ gap: `${gap}px`, height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px` }}
      role="list"
      aria-label="Interactive projects accordion gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const isFlipped = i === flippedIndex;
        const hasBack = Boolean(item.backContent);

        return (
          <div
            key={i}
            ref={(el: HTMLElement | null) => {
              panelRefs.current[i] = el;
            }}
            className={`group relative block min-w-0 min-h-0 flex-[1_1_0] cursor-pointer outline-none [transform-style:preserve-3d] [transform-origin:center] focus-visible:[box-shadow:0_0_0_2px_var(--ag-accent)] max-[720px]:w-full max-[720px]:flex-none max-[720px]:!transform-none ${
              isFlipped ? 'z-20 max-[720px]:h-[510px]' : isActive ? 'z-10 max-[720px]:h-[320px]' : 'max-[720px]:h-[110px]'
            } transition-[height] duration-500 ease-out`}
            style={
              {
                borderRadius: `${radius}px`,
                '--ag-accent': accentColor,
              } as CSSProperties
            }
            onClick={(e) => handleClick(i, e)}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => {
              if (flippedIndex === null) setActive(i);
            }}
            onKeyDown={(e) => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-expanded={hasBack ? isFlipped : undefined}
            aria-label={item.label}
          >
            {/* 3D Flipper shell — rotates ONLY this card on click */}
            <div
              ref={(el: HTMLElement | null) => {
                flipperRefs.current[i] = el;
              }}
              className="relative h-full w-full [transform-style:preserve-3d]"
              style={{ borderRadius: `${radius}px` }}
            >
              {/* FRONT FACE */}
              <div
                className="absolute inset-0 overflow-hidden [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [box-shadow:0_14px_36px_-18px_rgba(0,0,0,0.85)]"
                style={{ borderRadius: `${radius}px`, backgroundColor: item.cardBg || '#0a0a0b' }}
                aria-hidden={isFlipped}
              >
                <span className="absolute inset-0 overflow-hidden [border-radius:inherit]">
                  {item.image && item.imageFit === 'contain' ? (
                    <span
                      className="flex h-full w-full items-center justify-center p-8 sm:p-12"
                      style={{ backgroundColor: item.cardBg || '#FFFFFF' }}
                    >
                      <img
                        src={item.image}
                        alt={item.alt || item.label || ''}
                        width={item.imageWidth}
                        height={item.imageHeight}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="block max-h-full max-w-full select-none object-contain transition-transform duration-500 [-webkit-user-drag:none]"
                        style={{
                          transform: isActive ? 'scale(1)' : 'scale(0.92)',
                        }}
                      />
                    </span>
                  ) : (
                    <span
                      ref={(el: HTMLElement | null) => {
                        mediaRefs.current[i] = el;
                      }}
                      className="absolute left-1/2 top-1/2 [filter:grayscale(var(--ag-gray,1))]"
                      style={{
                        width: vertical ? '100%' : 'var(--ag-media-size, 320px)',
                        height: vertical ? 'var(--ag-media-size, 320px)' : '100%',
                      }}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.alt || item.label || ''}
                          width={item.imageWidth}
                          height={item.imageHeight}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="block h-full w-full select-none object-cover [-webkit-user-drag:none]"
                        />
                      ) : (
                        item.visual
                      )}
                    </span>
                  )}
                  <span
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        item.imageFit === 'contain'
                          ? 'linear-gradient(180deg, transparent 62%, rgba(11,11,12,0.58) 100%)'
                          : overlayBg,
                    }}
                    aria-hidden="true"
                  />
                </span>

                {/* Subtle hairline border */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border transition-colors duration-300"
                  style={{
                    borderRadius: `${radius}px`,
                    borderColor: isActive
                      ? `color-mix(in srgb, ${accentColor} 45%, rgba(255,255,255,0.12))`
                      : 'rgba(255,255,255,0.09)',
                  }}
                />

                {showLabels && (
                  <span
                    className="pointer-events-none absolute bottom-5 left-5 right-5 z-[2] flex items-end justify-between gap-4"
                    aria-hidden="true"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        ref={(el: HTMLElement | null) => {
                          barRefs.current[i] = el;
                        }}
                        className="h-[28px] w-[3px] flex-none rounded-[3px] opacity-0"
                        style={{
                          background: accentColor,
                          boxShadow: `0 0 12px color-mix(in srgb, ${accentColor} 60%, transparent)`,
                        }}
                      />
                      <span
                        ref={(el: HTMLElement | null) => {
                          textRefs.current[i] = el;
                        }}
                        className="overflow-hidden text-ellipsis whitespace-nowrap font-display text-[clamp(1rem,1.45vw,1.35rem)] font-semibold tracking-[0.01em] opacity-0 [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]"
                        style={{ color: textColor }}
                      >
                        {item.label}
                      </span>
                    </span>
                  </span>
                )}
              </div>

              {/* BACK FACE (Details shown when THIS card is clicked & flipped) */}
              {hasBack ? (
                <div
                  className="absolute inset-0 overflow-y-auto overflow-x-hidden border [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] [box-shadow:0_20px_48px_-16px_rgba(0,0,0,0.85)]"
                  style={{
                    borderRadius: `${radius}px`,
                    borderColor: `color-mix(in srgb, ${accentColor} 45%, rgba(255,255,255,0.14))`,
                  }}
                  aria-hidden={!isFlipped}
                >
                  {item.backContent}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { Linkedin01Icon, Mail01Icon } from '@hugeicons/core-free-icons';
import { COMPANY_INFO, FOUNDING_TEAM, type TeamMember } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import TiltedCard, { TiltedCardLayer } from '../../components/TiltedCard/TiltedCard';

interface TeamProps {
  theme: Theme;
}

interface MemberCardProps {
  member: TeamMember;
  isCEO?: boolean;
  isDark: boolean;
  delay?: number;
}

function TeamMemberCard({ member, isCEO = false, isDark, delay = 0 }: MemberCardProps) {
  const hasLinkedIn = Boolean(member.linkedInUrl);
  const emailHref = `mailto:${member.email || COMPANY_INFO.contactEmail}?subject=${encodeURIComponent(
    `Hello ${member.name} — Beecon Solutions`
  )}`;

  // Color rules:
  // CEO card = Yellow (#FFD629) in both dark & light modes
  // Co-founder cards = White (#FFFFFF) in light mode, Black (#0B0B0B) in dark mode
  const useLightInk = !isCEO && isDark;
  const primaryText = useLightInk ? 'text-white' : 'text-[#0B0B0B]';
  const secondaryText = useLightInk ? 'text-white/75' : isCEO ? 'text-[#0B0B0B]/80' : 'text-[#0B0B0B]/70';
  const mutedText = useLightInk ? 'text-white/45' : 'text-[#0B0B0B]/45';
  const surfaceBg = isCEO
    ? 'bg-[#FFD629]'
    : isDark
      ? 'bg-[#0B0B0B]'
      : 'bg-[#FFFFFF]';

  const cardBack = (
    <div
      className={`flex h-full w-full flex-col justify-between p-6 ${
        isCEO
          ? 'bg-gradient-to-br from-[#FFD629] via-[#F7C616] to-[#E5A800] text-[#0B0B0B]'
          : isDark
            ? 'bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#1A160B] text-white'
            : 'bg-gradient-to-br from-[#FFFFFF] via-[#FAF9F5] to-[#FFF6D6] text-[#0B0B0B]'
      }`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`hex-clip h-3.5 w-3.5 ${isCEO ? 'bg-[#0B0B0B]' : 'bg-[#FFD629]'}`}
          aria-hidden="true"
        />
        <span className={`text-[0.68rem] font-medium ${mutedText}`}>
          {COMPANY_INFO.name}
        </span>
      </div>

      <div>
        <p className={`font-display text-xl font-bold leading-snug ${primaryText}`}>
          {member.name}
        </p>
        <p className={`mt-1 text-sm font-medium ${isCEO ? 'text-[#0B0B0B]/85' : isDark ? 'text-[#FFD629]' : 'text-[#8A5A00]'}`}>
          {member.role}
        </p>
        <p className={`mt-4 text-xs leading-relaxed ${secondaryText}`}>
          Connect directly via LinkedIn or email.
        </p>
      </div>

      <div
        className={`flex flex-col gap-2.5 border-t pt-4 ${
          useLightInk ? 'border-white/12' : 'border-black/12'
        }`}
      >
        <div className="flex items-center gap-2">
          {hasLinkedIn ? (
            <a
              href={member.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${member.name} on LinkedIn`}
              className={`hex-btn-sm inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold transition-colors ${
                isCEO
                  ? 'bg-[#0B0B0B] text-[#FFD629] hover:bg-[#1F1F1F]'
                  : 'bg-[#FFD629] text-[#0B0B0B] hover:bg-[#FFE05C]'
              }`}
            >
              <HugeiconsIcon icon={Linkedin01Icon} size={14} strokeWidth={2} />
              LinkedIn
            </a>
          ) : (
            <span
              onClick={(e) => e.stopPropagation()}
              title="LinkedIn URL placeholder"
              className={`hex-btn-sm inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium ${
                isCEO
                  ? 'bg-black/12 text-[#0B0B0B]/65'
                  : useLightInk
                    ? 'bg-white/10 text-white/55'
                    : 'bg-black/6 text-[#0B0B0B]/55'
              }`}
            >
              <HugeiconsIcon icon={Linkedin01Icon} size={14} strokeWidth={1.9} />
              Soon
            </span>
          )}
          <div
            className={`hex-btn-sm flex-1 p-[1.5px] transition-colors ${
              isCEO
                ? 'bg-black/30 hover:bg-black/50'
                : useLightInk
                  ? 'bg-white/25 hover:bg-[#FFD629]'
                  : 'bg-black/20 hover:bg-[#0B0B0B]'
            }`}
          >
            <a
              href={emailHref}
              onClick={(e) => e.stopPropagation()}
              aria-label={`Email ${member.name}`}
              className={`hex-btn-sm inline-flex w-full items-center justify-center gap-1.5 px-4 py-[7px] text-xs font-semibold transition-colors ${
                isCEO
                  ? 'bg-[#FFD629] text-[#0B0B0B]'
                  : useLightInk
                    ? 'bg-[#0B0B0B] text-white'
                    : 'bg-white text-[#0B0B0B]'
              }`}
            >
              <HugeiconsIcon icon={Mail01Icon} size={14} strokeWidth={2} />
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  const cardWidth = isCEO ? '100%' : '100%';
  const cardHeight = isCEO ? 340 : 320;

  return (
    <TiltedCard
      containerWidth={cardWidth}
      containerHeight={cardHeight}
      imageWidth="100%"
      imageHeight={cardHeight}
      rotateAmplitude={12}
      scaleOnHover={1.04}
      radius={20}
      glare={isCEO ? 0.45 : isDark ? 0.5 : 0.35}
      glareColor={isCEO ? '#FFFFFF' : isDark ? '#FFD629' : '#FFFFFF'}
      shadow={isDark ? 0.65 : 0.22}
      parallax={1}
      showTooltip={false}
      captionText={`${member.name} — ${member.role}`}
      altText={`${member.name}, ${member.role} at ${COMPANY_INFO.name}`}
      flipOnClick
      backContent={cardBack}
      intro
      introDelay={delay}
      className={`w-full ${isCEO ? 'max-w-[290px]' : 'max-w-[265px]'}`}
      style={
        {
          '--tc-shadow-color': isDark ? 'rgba(0,0,0,0.65)' : 'rgba(11,11,11,0.18)',
          '--tc-rim-color': isCEO
            ? 'rgba(11,11,11,0.15)'
            : isDark
              ? 'rgba(255,255,255,0.14)'
              : 'rgba(11,11,11,0.10)',
          '--tc-rim-light': isCEO
            ? 'rgba(255,255,255,0.6)'
            : isDark
              ? 'rgba(255,255,255,0.22)'
              : 'rgba(255,255,255,0.95)',
        } as React.CSSProperties
      }
    >
      {/* Full-bleed Photo OR Full-bleed Architectural Surface (depth=0 prevents edge gaps on tilt) */}
      <TiltedCardLayer depth={0} className={`${surfaceBg} overflow-hidden`}>
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            width={member.photoWidth ?? 720}
            height={member.photoHeight ?? 960}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ objectPosition: member.photoPosition ?? '50% 20%' }}
            className="block h-full w-full select-none object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
            {/* Subtle full-bleed typographic monogram watermark */}
            <span
              aria-hidden="true"
              className={`font-display text-[8.5rem] font-bold leading-none tracking-tighter select-none ${
                isCEO
                  ? 'text-[#0B0B0B]/[0.10]'
                  : isDark
                    ? 'text-white/[0.08]'
                    : 'text-[#0B0B0B]/[0.06]'
              }`}
            >
              {member.initials}
            </span>

            {/* Full-bleed minimalist silhouette arc */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 280"
              className={`pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[84%] w-auto ${
                isCEO
                  ? 'text-[#0B0B0B]/[0.14]'
                  : isDark
                    ? 'text-white/[0.11]'
                    : 'text-[#0B0B0B]/[0.09]'
              }`}
              fill="currentColor"
            >
              <circle cx="120" cy="88" r="46" />
              <path d="M24 280c0-56 43-98 96-98s96 42 96 98H24z" />
            </svg>
          </div>
        )}

        {/* Clean bottom gradient scrim covering only lower 42% so full faces & shoulders stay bright */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
          style={{
            background: member.photo
              ? isCEO
                ? 'linear-gradient(180deg, rgba(255,214,41,0) 0%, rgba(255,214,41,0.72) 58%, rgba(255,214,41,0.96) 100%)'
                : 'linear-gradient(180deg, rgba(11,11,11,0) 0%, rgba(11,11,11,0.68) 58%, rgba(11,11,11,0.92) 100%)'
              : isCEO
                ? 'linear-gradient(180deg, transparent 0%, rgba(255,214,41,0.72) 65%, rgba(255,214,41,0.96) 100%)'
                : isDark
                  ? 'linear-gradient(180deg, transparent 0%, rgba(11,11,11,0.78) 65%, rgba(11,11,11,0.98) 100%)'
                  : 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.82) 65%, rgba(255,255,255,0.98) 100%)',
          }}
        />
      </TiltedCardLayer>

      {/* Direct Name, Role & LinkedIn/Email Icon Buttons directly on the card (NO inner box!) */}
      <TiltedCardLayer depth={14} className="flex flex-col justify-end p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3
              className={`font-display text-lg font-bold leading-snug ${
                member.photo && !isCEO ? 'text-white' : primaryText
              }`}
            >
              {member.name}
            </h3>
            <p
              className={`mt-0.5 text-xs font-medium ${
                member.photo && !isCEO
                  ? 'text-[#FFD629]'
                  : isCEO
                    ? 'text-[#0B0B0B]/85'
                    : isDark
                      ? 'text-[#FFD629]'
                      : 'text-[#8A5A00]'
              }`}
            >
              {member.role}
            </p>
          </div>

          {/* Two small hexagonal icon buttons: LinkedIn & Email */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
            {hasLinkedIn ? (
              <a
                href={member.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${member.name} on LinkedIn`}
                title="LinkedIn"
                className={`hex-clip inline-flex h-11 w-11 items-center justify-center transition-transform hover:scale-105 ${
                  isCEO
                    ? 'bg-[#0B0B0B] text-[#FFD629]'
                    : member.photo || isDark
                      ? 'bg-white/18 text-white backdrop-blur-md hover:bg-[#FFD629] hover:text-[#0B0B0B]'
                      : 'bg-black/10 text-[#0B0B0B] hover:bg-[#FFD629]'
                }`}
              >
                <HugeiconsIcon icon={Linkedin01Icon} size={15} strokeWidth={2} />
              </a>
            ) : (
              <span
                title="LinkedIn"
                aria-label={`${member.name} LinkedIn link pending`}
                className={`hex-clip inline-flex h-11 w-11 items-center justify-center opacity-55 ${
                  isCEO
                    ? 'bg-black/15 text-[#0B0B0B]'
                    : member.photo || isDark
                      ? 'bg-white/14 text-white/80'
                      : 'bg-black/8 text-[#0B0B0B]/70'
                }`}
              >
                <HugeiconsIcon icon={Linkedin01Icon} size={15} strokeWidth={1.9} />
              </span>
            )}

            <a
              href={emailHref}
              onClick={(e) => e.stopPropagation()}
              aria-label={`Email ${member.name}`}
              title={`Email ${member.name}`}
              className={`hex-clip inline-flex h-11 w-11 items-center justify-center transition-transform hover:scale-105 ${
                isCEO
                  ? 'bg-[#0B0B0B] text-[#FFD629]'
                  : member.photo || isDark
                    ? 'bg-white/18 text-white backdrop-blur-md hover:bg-[#FFD629] hover:text-[#0B0B0B]'
                    : 'bg-black/10 text-[#0B0B0B] hover:bg-[#FFD629]'
              }`}
            >
              <HugeiconsIcon icon={Mail01Icon} size={15} strokeWidth={2} />
            </a>
          </div>
        </div>
      </TiltedCardLayer>
    </TiltedCard>
  );
}

export function Team({ theme }: TeamProps) {
  const isDark = theme === 'dark';
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 78%', 'center 55%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });
  const stemScale = useTransform(smoothProgress, [0, 0.45], prefersReduced ? [1, 1] : [0, 1]);
  const branchScale = useTransform(smoothProgress, [0.35, 1], prefersReduced ? [1, 1] : [0, 1]);

  const ceo =
    FOUNDING_TEAM.find((m) => m.role.toLowerCase().includes('executive')) ?? FOUNDING_TEAM[0];
  const cofounders = FOUNDING_TEAM.filter((m) => m !== ceo);

  const lineColor = isDark ? 'rgba(255, 214, 41, 0.42)' : 'rgba(180, 125, 0, 0.48)';
  const nodeColor = '#FFD629';

  return (
    <section
      ref={sectionRef}
      id="team"
      className="cv-section relative scroll-mt-20 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            title="The People Behind the Ideas."
            description="A founding team uniting engineering curiosity, product thinking, and practical problem-solving."
            align="center"
          />
        </div>

        {/* ORG-CHART TREE STRUCTURE: CEO on top connected to Co-founders below */}
        <div className="mt-16 flex flex-col items-center">
          {/* Top Node: CEO (Yellow in both light and dark modes) */}
          <div className="relative z-10 flex w-full justify-center">
            <TeamMemberCard member={ceo} isCEO isDark={isDark} delay={0} />
          </div>

          {/* Vertical connector stem from CEO down to distribution bar */}
          <div className="relative flex flex-col items-center" aria-hidden="true">
            <span
              className="hex-clip h-3.5 w-3.5"
              style={{ backgroundColor: nodeColor }}
            />
            <motion.span
              className="h-7 w-[2px] origin-top sm:h-10"
              style={{ backgroundColor: lineColor, scaleY: stemScale }}
            />
          </div>

          {/* Co-founders row with mathematically exact gap-immune tree connectors */}
          <div className="grid w-full grid-cols-1 justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {cofounders.map((member, index) => {
              const isFirst = index === 0;
              const isLast = index === cofounders.length - 1;
              return (
                <div
                  key={member.name}
                  className="relative flex w-full flex-col items-center lg:px-3"
                >
                  {/* Horizontal connector segment (connects dead-center across all 4 cards) */}
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 hidden h-[2px] lg:block"
                    style={{
                      backgroundColor: lineColor,
                      left: isFirst ? '50%' : '0',
                      right: isLast ? '50%' : '0',
                      scaleX: branchScale,
                      transformOrigin: index < 2 ? 'right center' : 'left center',
                    }}
                  />

                  {/* Individual vertical drop branch (Desktop lg+) */}
                  <div className="hidden flex-col items-center lg:flex" aria-hidden="true">
                    <motion.span
                      className="h-8 w-[2px] origin-top"
                      style={{ backgroundColor: lineColor, scaleY: branchScale }}
                    />
                    <span
                      className="hex-clip -mt-1 mb-2 h-3 w-3"
                      style={{ backgroundColor: nodeColor }}
                    />
                  </div>

                  <TeamMemberCard
                    member={member}
                    isDark={isDark}
                    delay={(index + 1) * 75}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

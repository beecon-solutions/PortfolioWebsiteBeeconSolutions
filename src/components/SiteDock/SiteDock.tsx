import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  Folder01Icon,
  Home01Icon,
  InformationCircleIcon,
  Layers01Icon,
  Mail01Icon,
  Moon02Icon,
  Sun01Icon,
  UserGroupIcon,
} from '@hugeicons/core-free-icons';
import { COMPANY_INFO, NAV_ITEMS } from '../../data/siteData';
import type { Theme } from '../../hooks/useTheme';
import { useActiveSection } from '../../hooks/useActiveSection';
import { BeeconLogo } from '../BeeconLogo/BeeconLogo';
import Dock, { type DockItemData } from '../Dock/Dock';

interface SiteDockProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const SECTION_IDS = [...NAV_ITEMS.map((item) => item.id), 'approach'];

interface HexGlassGlyphProps {
  icon: typeof Home01Icon;
  gradient: string;
  active?: boolean;
  theme: Theme;
}

/**
 * Hexagonal honeycomb GlassIcons tile inside each Dock slot:
 * tilted gradient hex backplate + frosted beveled hex glass front + Hugeicons glyph.
 */
function HexGlassGlyph({ icon, gradient, active = false, theme }: HexGlassGlyphProps) {
  const isDark = theme === 'dark';

  return (
    <span className="relative flex h-full w-full items-center justify-center p-[4px]">
      {/* Tilted gradient honeycomb backplate */}
      <span
        aria-hidden="true"
        className={`hex-clip absolute inset-[4px] origin-center transition-transform duration-300 ease-out group-hover:rotate-[24deg] group-hover:scale-105 ${
          active ? 'rotate-[20deg] opacity-100' : 'rotate-[12deg] opacity-85'
        }`}
        style={{ background: gradient }}
      />

      {/* Frosted beveled hexagonal glass front */}
      <span
        aria-hidden="true"
        className="hex-clip relative z-[1] flex h-full w-full items-center justify-center transition-transform duration-200 ease-out group-active:scale-[0.92]"
        style={{
          background: isDark
            ? 'linear-gradient(145deg, rgba(255,255,255,0.30) 0%, rgba(220,220,220,0.14) 100%)'
            : 'linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(235,235,235,0.38) 100%)',
          backdropFilter: 'blur(6px) saturate(140%)',
          WebkitBackdropFilter: 'blur(6px) saturate(140%)',
        }}
      >
        <span
          className="flex items-center justify-center text-white"
          style={{
            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.42))',
            fontSize: '0.46em',
          }}
        >
          <HugeiconsIcon icon={icon} size="1em" strokeWidth={2.05} />
        </span>
      </span>
    </span>
  );
}

export function SiteDock({ theme, onToggleTheme }: SiteDockProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const sectionActiveId = useActiveSection(SECTION_IDS);

  const isRouteActive = (routePath: string, sectionId?: string) => {
    if (pathname === '/' && sectionId) return sectionActiveId === sectionId;
    return pathname === routePath;
  };

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const go = (routePath: string, sectionId?: string) => {
    if (pathname === '/' && sectionId) {
      // #home uses lg:sticky inside the Hero+About wrapper, so scrollIntoView() stops
      // at the bottom of the sticky range (near About) instead of y=0.
      if (sectionId === 'home') {
        scrollToTop();
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(routePath);
  };

  const dockItems: DockItemData[] = [
    {
      icon: (
        <HexGlassGlyph
          icon={Home01Icon}
          gradient="linear-gradient(135deg, #FFE047, #D99600)"
          active={isRouteActive('/', 'home')}
          theme={theme}
        />
      ),
      label: 'Home',
      active: isRouteActive('/', 'home'),
      onClick: () => go('/', 'home'),
    },
    {
      icon: (
        <HexGlassGlyph
          icon={InformationCircleIcon}
          gradient="linear-gradient(135deg, #FBBF24, #B45309)"
          active={isRouteActive('/about', 'about')}
          theme={theme}
        />
      ),
      label: 'About',
      active: isRouteActive('/about', 'about'),
      onClick: () => go('/about', 'about'),
    },
    {
      icon: (
        <HexGlassGlyph
          icon={Layers01Icon}
          gradient="linear-gradient(135deg, #52525B, #18181B)"
          active={isRouteActive('/services', 'expertise')}
          theme={theme}
        />
      ),
      label: 'Services',
      active: isRouteActive('/services', 'expertise'),
      onClick: () => go('/services', 'expertise'),
    },
    {
      icon: (
        <HexGlassGlyph
          icon={Folder01Icon}
          gradient="linear-gradient(135deg, #FFD629, #EA8C00)"
          active={isRouteActive('/products/quink', 'products')}
          theme={theme}
        />
      ),
      label: 'Projects',
      active: isRouteActive('/products/quink', 'products'),
      onClick: () => go('/products/quink', 'products'),
    },
    {
      icon: (
        <HexGlassGlyph
          icon={UserGroupIcon}
          gradient="linear-gradient(135deg, #71717A, #27272A)"
          active={isRouteActive('/team', 'team')}
          theme={theme}
        />
      ),
      label: 'Team',
      active: isRouteActive('/team', 'team'),
      onClick: () => go('/team', 'team'),
    },
    {
      icon: (
        <HexGlassGlyph
          icon={Mail01Icon}
          gradient="linear-gradient(135deg, #FFE45C, #CA8A04)"
          active={isRouteActive('/contact', 'contact')}
          theme={theme}
        />
      ),
      label: 'Contact',
      active: isRouteActive('/contact', 'contact'),
      onClick: () => go('/contact', 'contact'),
    },
    { separator: true },
    {
      icon: (
        <HexGlassGlyph
          icon={theme === 'dark' ? Sun01Icon : Moon02Icon}
          gradient={
            theme === 'dark'
              ? 'linear-gradient(135deg, #FFD629, #F59E0B)'
              : 'linear-gradient(135deg, #3F3F46, #09090B)'
          }
          theme={theme}
        />
      ),
      label: theme === 'dark' ? 'Light Mode' : 'Dark Mode',
      onClick: onToggleTheme,
    },
  ];

  return (
    <>
      {/* Minimal floating brand corner */}
      <Link
        to="/"
        onClick={() => {
          if (pathname === '/') scrollToTop();
        }}
        aria-label={`${COMPANY_INFO.name} — Back to home`}
        className="group fixed left-4 top-4 z-40 inline-flex items-center gap-2 rounded-lg p-1 transition-opacity hover:opacity-90 focus-visible:outline-offset-4 sm:left-8 sm:top-6 sm:gap-2.5"
      >
        <BeeconLogo
          theme={theme}
          variant="mark"
          className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9"
          alt="Beecon Solutions mark"
        />
        <span className="font-display text-[0.95rem] font-semibold tracking-tight text-[var(--text-primary)] drop-shadow-[0_1px_12px_rgba(0,0,0,0.2)] sm:text-[1rem]">
          {COMPANY_INFO.name}
        </span>
      </Link>

      {/* Floating React Bits Dock with hexagonal GlassIcons */}
      <Dock
        items={dockItems}
        theme={theme}
        position="bottom"
        baseItemSize={48}
        magnification={66}
        panelHeight={64}
        distance={185}
        gap={8}
        roundness={0.5}
        accentColor="#FFD629"
        badgeColor="#F9AC06"
        bounce
        autoHide={false}
        tiles={false}
        showLabels
        showIndicators
        showBadges={false}
        className="safe-dock-bottom !fixed z-50 max-w-[calc(100vw-16px)]"
      />
    </>
  );
}

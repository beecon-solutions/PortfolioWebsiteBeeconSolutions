import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import SoftAurora from './components/SoftAurora/SoftAurora';
import { SiteDock } from './components/SiteDock/SiteDock';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { QuinkPage } from './pages/QuinkPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        {/* Global WebGL2 SoftAurora background: black & yellow (dark) / white & yellow (light) */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <SoftAurora
            speed={0.55}
            scale={1.45}
            brightness={isDark ? 1.15 : 1.05}
            color1={isDark ? '#171717' : '#FFFFFF'}
            color2="#FFD629"
            bandHeight={0.5}
            bandSpread={1}
            enableMouseInteraction
            mouseInfluence={0.25}
            spectrum={0}
            colorSpeed={0.8}
            noiseFrequency={2.4}
            noiseAmplitude={1}
            tilt={-8}
            octaveDecay={0.12}
            layerOffset={1.2}
            clickPulse
            intro
            lightMode={!isDark}
            opacity={isDark ? 0.92 : 0.72}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 40%, rgba(11,11,11,0.16) 0%, rgba(11,11,11,0.52) 72%, rgba(11,11,11,0.72) 100%)'
                : 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.52) 76%, rgba(255,255,255,0.72) 100%)',
            }}
          />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#FFD629] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0B0B0B]"
        >
          Skip to main content
        </a>

        <SiteDock theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10">
          <Routes>
            <Route path="/" element={<HomePage theme={theme} />} />
            <Route path="/about" element={<AboutPage theme={theme} />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/products/quink" element={<QuinkPage theme={theme} />} />
            <Route path="/team" element={<TeamPage theme={theme} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <div className="relative z-10">
          <Footer theme={theme} />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;

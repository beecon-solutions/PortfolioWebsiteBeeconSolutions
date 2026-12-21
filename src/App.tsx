import { MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import SoftAurora from './components/SoftAurora/SoftAurora';
import { SiteDock } from './components/SiteDock/SiteDock';
import { Footer } from './components/Footer/Footer';
import { Hero } from './sections/Hero/Hero';
import { About } from './sections/About/About';
import { Expertise } from './sections/Expertise/Expertise';
import { Products } from './sections/Products/Products';
import { Process } from './sections/Process/Process';
import { Team } from './sections/Team/Team';
import { Contact } from './sections/Contact/Contact';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <MotionConfig reducedMotion="user">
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
          {/* Subtle readability veil keeping body text crisp at WCAG 4.5:1+ */}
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
          {/* Scoped sticky wrapper so Hero stays pinned only while About glides over it */}
          <div className="relative">
            <Hero theme={theme} />
            <About theme={theme} />
          </div>
          <Expertise />
          <Products theme={theme} />
          <Process />
          <Team theme={theme} />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer theme={theme} />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;

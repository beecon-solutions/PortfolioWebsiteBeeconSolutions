import { SEO } from '../components/SEO/SEO';
import { Hero } from '../sections/Hero/Hero';
import { About } from '../sections/About/About';
import { Expertise } from '../sections/Expertise/Expertise';
import { Products } from '../sections/Products/Products';
import { Process } from '../sections/Process/Process';
import { Team } from '../sections/Team/Team';
import { Contact } from '../sections/Contact/Contact';
import type { Theme } from '../hooks/useTheme';

interface HomePageProps {
  theme: Theme;
}

export function HomePage({ theme }: HomePageProps) {
  return (
    <>
      <SEO path="/" />
      <div className="relative">
        <Hero theme={theme} />
        <About theme={theme} />
      </div>
      <Expertise />
      <Products theme={theme} />
      <Process />
      <Team theme={theme} />
      <Contact />
    </>
  );
}

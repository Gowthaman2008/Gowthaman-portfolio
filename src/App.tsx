import { Suspense, lazy, useRef } from 'react';
import { CinematicExperience } from '@/components/cinematic/CinematicExperience';
import { Navigation } from '@/components/shared/Navigation';
import { Footer } from '@/components/shared/Footer';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const About = lazy(() =>
  import('@/components/sections/About').then((m) => ({ default: m.About }))
);
const Services = lazy(() =>
  import('@/components/sections/Services').then((m) => ({ default: m.Services }))
);
const TechnicalStack = lazy(() =>
  import('@/components/sections/TechnicalStack').then((m) => ({
    default: m.TechnicalStack,
  }))
);
const Workflow = lazy(() =>
  import('@/components/sections/Workflow').then((m) => ({ default: m.Workflow }))
);
const Company = lazy(() =>
  import('@/components/sections/Company').then((m) => ({ default: m.Company }))
);
const Contact = lazy(() =>
  import('@/components/sections/Contact').then((m) => ({ default: m.Contact }))
);
const Projects = lazy(() =>
  import('@/components/sections/Projects').then((m) => ({ default: m.Projects }))
);
const Certifications = lazy(() =>
  import('@/components/sections/Certifications').then((m) => ({
    default: m.Certifications,
  }))
);

export function App() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  useSmoothScroll(!reducedMotion, scrollContainerRef);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div
      id="app-scroll-container"
      ref={scrollContainerRef}
      className="app-scroll-container"
    >
      <div id="top" className="min-h-full bg-[#F4F1F7] text-[#0B090E]">
        <main>
          <CinematicExperience
            scrollContainerRef={scrollContainerRef}
            onExplorePortfolio={() => scrollToSection('portfolio-content')}
            onContactClick={() => scrollToSection('contact')}
          />

          <div id="portfolio-content" className="relative z-40 bg-[#F4F1F7]">
            <Navigation />
            <Suspense
              fallback={
                <div className="py-24 text-center font-mono text-xs text-[#77737D]">
                  Loading...
                </div>
              }
            >
              {PORTFOLIO_CONFIG.sectionVisibility.about && <About />}
              {PORTFOLIO_CONFIG.sectionVisibility.services && <Services />}
              {PORTFOLIO_CONFIG.sectionVisibility.technicalStack && <TechnicalStack />}
              {PORTFOLIO_CONFIG.sectionVisibility.workflow && <Workflow />}
              {PORTFOLIO_CONFIG.sectionVisibility.company && <Company />}
              <Projects />
              <Certifications />
              {PORTFOLIO_CONFIG.sectionVisibility.contact && <Contact />}
            </Suspense>
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

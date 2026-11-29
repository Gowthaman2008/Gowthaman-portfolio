import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scrolling via Lenis bound to the internal scroll container on desktop.
 * Disabled on mobile/touch devices so native touch scrolling works cleanly
 * inside .app-scroll-container without fighting ScrollTrigger or Chrome toolbar.
 */
export function useSmoothScroll(
  enabled: boolean,
  scrollContainerRef: React.RefObject<HTMLDivElement | null>
) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const isTouchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 1024);
    const wrapper = scrollContainerRef.current;

    if (!enabled || isTouchDevice || !wrapper) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const content = (wrapper.firstElementChild as HTMLElement) || wrapper;
    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoRaf: false,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, scrollContainerRef]);

  return lenisRef;
}

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { buildMasterTimeline } from '@/animations/masterTimeline';
import type { CornerTheme } from '@/components/shared/CornerMetadata';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicTimeline(containerRef: React.RefObject<HTMLDivElement | null>) {
  const reducedMotion = useReducedMotion();
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [isComplete, setIsComplete] = useState(reducedMotion);
  const [theme, setTheme] = useState<CornerTheme>(reducedMotion ? 'light' : 'dark');
  const [sceneLabel, setSceneLabel] = useState(reducedMotion ? '11 · GOWTHAMAN' : '01 · INTRO');
  const [timecode, setTimecode] = useState('00:00:00');
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  // Build master timeline cleanly inside useGSAP for React Strict Mode safety
  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const tl = buildMasterTimeline(root, {
        onThemeChange: setTheme,
        onSceneChange: setSceneLabel,
        onProgress: (p, tc) => {
          setProgress(p);
          setTimecode(tc);
        },
        onComplete: () => {
          setIsComplete(true);
        },
      });

      tlRef.current = tl;

      if (reducedMotion) {
        tl.progress(1).pause();
        setIsComplete(true);
        setTheme('light');
        return;
      }

      tl.pause(0);
      const scrollerEl = document.getElementById('scroll-container') || undefined;
      stRef.current = ScrollTrigger.create({
        scroller: scrollerEl,
        trigger: root,
        start: 'top top',
        end: '+=1400%',
        pin: true,
        scrub: 1.15,
        animation: tl,
        onUpdate: (self) => {
          setIsComplete(self.progress >= 0.99);
        },
      });
      ScrollTrigger.refresh();

      return () => {
        stRef.current?.kill();
        stRef.current = null;
        tl.kill();
        tlRef.current = null;
      };
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const replay = useCallback(() => {
    const scroller = document.getElementById('scroll-container');
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return {
    isComplete,
    theme,
    sceneLabel,
    timecode,
    progress,
    replay,
  };
}

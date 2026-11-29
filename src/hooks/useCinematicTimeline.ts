import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { buildMasterTimeline } from '@/animations/masterTimeline';
import type { CornerTheme } from '@/components/shared/CornerMetadata';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function useCinematicTimeline(containerRef: React.RefObject<HTMLDivElement | null>) {
  const reducedMotion = useReducedMotion();
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const lastWidthRef = useRef<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const lastTcBucketRef = useRef<string>('');

  const [isComplete, setIsComplete] = useState(reducedMotion);
  const [theme, setTheme] = useState<CornerTheme>(reducedMotion ? 'light' : 'dark');
  const [sceneLabel, setSceneLabel] = useState(reducedMotion ? '11 · GOWTHAMAN' : '01 · INTRO');
  const [timecode, setTimecode] = useState('00:00:00');
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  // Build master timeline & single ScrollTrigger inside useGSAP for Strict Mode safety
  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const tl = buildMasterTimeline(root, {
        onThemeChange: setTheme,
        onSceneChange: setSceneLabel,
        onProgress: (p, tc) => {
          const bucket = tc.slice(0, 6); // Throttle React updates to ~1s/10frames
          if (bucket !== lastTcBucketRef.current) {
            lastTcBucketRef.current = bucket;
            setTimecode(tc);
            setProgress(p);
          }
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
      const scrollerEl = document.getElementById('app-scroll-container') || undefined;
      stRef.current = ScrollTrigger.create({
        scroller: scrollerEl,
        trigger: root,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 9)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.55,
        animation: tl,
        onUpdate: (self) => {
          setIsComplete(self.progress >= 0.99);
        },
      });

      // Refresh once fonts are ready for accurate text/workflow measurements
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          stRef.current?.refresh();
        });
      }

      return () => {
        stRef.current?.kill();
        stRef.current = null;
        tl.kill();
        tlRef.current = null;
      };
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  // Debounced refresh ONLY on genuine width or orientation changes (ignores mobile address bar height resize)
  useEffect(() => {
    let timer: number | undefined;
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      if (currentWidth === lastWidthRef.current) return;
      lastWidthRef.current = currentWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);
    };
    const handleOrientation = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        lastWidthRef.current = window.innerWidth;
        ScrollTrigger.refresh();
      }, 250);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleOrientation);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientation);
    };
  }, []);

  const replay = useCallback(() => {
    const scroller = document.getElementById('app-scroll-container');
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

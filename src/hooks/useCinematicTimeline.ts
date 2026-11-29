import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { buildMasterTimeline } from '@/animations/masterTimeline';
import type { CornerTheme } from '@/components/shared/CornerMetadata';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function useCinematicTimeline(
  wrapperRef: React.RefObject<HTMLDivElement | null>,
  stageRef: React.RefObject<HTMLElement | null>,
  scrollContainerRef: React.RefObject<HTMLDivElement | null>
) {
  const reducedMotion = useReducedMotion();
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const lastTcBucketRef = useRef<string>('');

  const [isComplete, setIsComplete] = useState(reducedMotion);
  const [theme, setTheme] = useState<CornerTheme>(reducedMotion ? 'light' : 'dark');
  const [sceneLabel, setSceneLabel] = useState(reducedMotion ? '11 · GOWTHAMAN' : '01 · INTRO');
  const [timecode, setTimecode] = useState('00:00:00');
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  // Measure internal scroll container height via ResizeObserver and sync --stage-height
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const updateStageHeight = () => {
      const h = scroller.clientHeight;
      const w = scroller.clientWidth;
      if (h > 0) {
        scroller.style.setProperty('--stage-height', `${h}px`);
      }
      return { w, h };
    };

    lastSizeRef.current = updateStageHeight();

    let timer: number | undefined;
    const ro = new ResizeObserver(() => {
      const prev = lastSizeRef.current;
      const next = updateStageHeight();
      if (next.w !== prev.w || Math.abs(next.h - prev.h) > 2) {
        lastSizeRef.current = next;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          stRef.current?.refresh();
        }, 180);
      }
    });

    ro.observe(scroller);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, [scrollContainerRef]);

  // Build master timeline & single ScrollTrigger inside useGSAP for Strict Mode safety
  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const stage = stageRef.current;
      const scroller = scrollContainerRef.current;
      if (!wrapper || !stage || !scroller) return;

      // Ensure --stage-height is set before creating ScrollTrigger
      if (scroller.clientHeight > 0) {
        scroller.style.setProperty('--stage-height', `${scroller.clientHeight}px`);
      }

      const tl = buildMasterTimeline(stage, {
        onThemeChange: setTheme,
        onSceneChange: setSceneLabel,
        onProgress: (p, tc) => {
          const bucket = tc.slice(0, 6);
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
      const scrollDistance = () => Math.round((scroller.clientHeight || window.innerHeight) * 9);

      stRef.current = ScrollTrigger.create({
        trigger: wrapper,
        scroller,
        animation: tl,
        start: 'top top',
        end: () => `+=${scrollDistance()}`,
        pin: stage,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setIsComplete(self.progress >= 0.99);
        },
      });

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
    { scope: wrapperRef, dependencies: [reducedMotion] }
  );

  const replay = useCallback(() => {
    const scroller = scrollContainerRef.current;
    if (scroller) {
      scroller.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [scrollContainerRef, reducedMotion]);

  return {
    isComplete,
    theme,
    sceneLabel,
    timecode,
    progress,
    replay,
  };
}

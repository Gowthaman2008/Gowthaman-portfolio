import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildMasterTimeline } from '@/animations/masterTimeline';
import type { CornerTheme } from '@/components/shared/CornerMetadata';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SCROLL_DISTANCE_MULTIPLIER = 8;

export function useCinematicTimeline(
  trackRef: React.RefObject<HTMLDivElement | null>,
  stageRef: React.RefObject<HTMLElement | null>,
  scrollContainerRef: React.RefObject<HTMLDivElement | null>
) {
  const reducedMotion = useReducedMotion();
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const lastTcRef = useRef<string>('00:00:00');

  const [isComplete, setIsComplete] = useState(reducedMotion);
  const [theme, setTheme] = useState<CornerTheme>(reducedMotion ? 'light' : 'dark');
  const [sceneLabel, setSceneLabel] = useState(reducedMotion ? '11 · GOWTHAMAN' : '01 · INTRO');
  const [timecode, setTimecode] = useState('00:00:00');
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const scroller = scrollContainerRef.current;
    if (!track || !stage || !scroller) return;

    const updateStageMetrics = () => {
      const h = scroller.clientHeight;
      const w = scroller.clientWidth;
      if (h > 0) {
        const stagePx = `${h}px`;
        const distPx = `${h * SCROLL_DISTANCE_MULTIPLIER}px`;
        scroller.style.setProperty('--stage-height', stagePx);
        scroller.style.setProperty('--scroll-distance', distPx);
        track.style.setProperty('--stage-height', stagePx);
        track.style.setProperty('--scroll-distance', distPx);
      }
      return { w, h };
    };

    lastSizeRef.current = updateStageMetrics();

    const ctx = gsap.context(() => {
      const tl = buildMasterTimeline(stage, {
        onThemeChange: setTheme,
        onSceneChange: setSceneLabel,
        onProgress: (p, tc) => {
          if (tc !== lastTcRef.current) {
            lastTcRef.current = tc;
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

      const isMobileMode =
        'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 1024;

      if (isMobileMode) {
        let rafId: number | null = null;

        const updateAnimation = () => {
          rafId = null;
          const viewportHeight = scroller.clientHeight;
          const trackRect = track.getBoundingClientRect();
          const scrollerRect = scroller.getBoundingClientRect();
          const scrollDistance = track.offsetHeight - viewportHeight;
          if (scrollDistance <= 0) return;

          const scrolled = scrollerRect.top + scroller.clientTop - trackRect.top;
          const p = gsap.utils.clamp(0, 1, scrolled / scrollDistance);
          tl.totalProgress(p);
          setIsComplete(p >= 0.99);
        };

        const handleScroll = () => {
          if (rafId !== null) return;
          rafId = requestAnimationFrame(updateAnimation);
        };

        scroller.addEventListener('scroll', handleScroll, { passive: true });
        updateAnimation();

        const ro = new ResizeObserver(() => {
          const prev = lastSizeRef.current;
          const next = updateStageMetrics();
          if (next.w !== prev.w || Math.abs(next.h - prev.h) > 2) {
            lastSizeRef.current = next;
            updateAnimation();
          }
        });
        ro.observe(scroller);

        return () => {
          scroller.removeEventListener('scroll', handleScroll);
          if (rafId !== null) cancelAnimationFrame(rafId);
          ro.disconnect();
        };
      }

      // Desktop: ScrollTrigger scrubbing the paused master timeline
      stRef.current = ScrollTrigger.create({
        id: 'desktop-cinematic',
        trigger: track,
        scroller,
        start: 'top top',
        end: 'bottom bottom',
        animation: tl,
        scrub: true,
        pin: false,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setIsComplete(self.progress >= 0.99);
        },
      });

      let resizeTimer: number | undefined;
      const ro = new ResizeObserver(() => {
        const prev = lastSizeRef.current;
        const next = updateStageMetrics();
        if (next.w !== prev.w || Math.abs(next.h - prev.h) > 2) {
          lastSizeRef.current = next;
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            stRef.current?.refresh();
          }, 180);
        }
      });
      ro.observe(scroller);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          stRef.current?.refresh();
        });
      }

      return () => {
        window.clearTimeout(resizeTimer);
        ro.disconnect();
        stRef.current?.kill();
        stRef.current = null;
      };
    }, stage);

    return () => {
      stRef.current?.kill();
      stRef.current = null;
      tlRef.current?.kill();
      tlRef.current = null;
      ctx.revert();
    };
  }, [trackRef, stageRef, scrollContainerRef, reducedMotion]);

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

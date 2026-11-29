import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { buildMasterTimeline } from '@/animations/masterTimeline';
import type { CornerTheme } from '@/components/shared/CornerMetadata';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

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
  const lastTcBucketRef = useRef<string>('');

  const [isComplete, setIsComplete] = useState(reducedMotion);
  const [theme, setTheme] = useState<CornerTheme>(reducedMotion ? 'light' : 'dark');
  const [sceneLabel, setSceneLabel] = useState(reducedMotion ? '11 · GOWTHAMAN' : '01 · INTRO');
  const [timecode, setTimecode] = useState('00:00:00');
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  // Measure internal scroll container height via ResizeObserver and sync CSS variables
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (!scroller) return;

    const updateStageMetrics = () => {
      const h = scroller.clientHeight;
      const w = scroller.clientWidth;
      if (h > 0) {
        scroller.style.setProperty('--stage-height', `${h}px`);
        scroller.style.setProperty('--scroll-distance', `${h * SCROLL_DISTANCE_MULTIPLIER}px`);
      }
      return { w, h };
    };

    lastSizeRef.current = updateStageMetrics();

    let timer: number | undefined;
    const ro = new ResizeObserver(() => {
      const prev = lastSizeRef.current;
      const next = updateStageMetrics();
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

  // Build master timeline & connect ScrollTrigger (with native scroll fallback if ST fails)
  useGSAP(
    () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const scroller = scrollContainerRef.current;
      if (!track || !stage || !scroller) return;

      if (scroller.clientHeight > 0) {
        scroller.style.setProperty('--stage-height', `${scroller.clientHeight}px`);
        scroller.style.setProperty(
          '--scroll-distance',
          `${scroller.clientHeight * SCROLL_DISTANCE_MULTIPLIER}px`
        );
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

      let fallbackActive = false;
      let rafId = 0;

      const syncFallbackProgress = () => {
        rafId = 0;
        const trackTop = track.getBoundingClientRect().top;
        const containerTop = scroller.getBoundingClientRect().top;
        const distance = track.offsetHeight - scroller.clientHeight;
        if (distance <= 0) return;

        const p = gsap.utils.clamp(0, 1, (containerTop - trackTop) / distance);
        tl.progress(p);
        setIsComplete(p >= 0.99);
      };

      const onNativeScroll = () => {
        if (fallbackActive) {
          if (!rafId) {
            rafId = requestAnimationFrame(syncFallbackProgress);
          }
          return;
        }

        // If ScrollTrigger fails to advance while scroller has scrolled, switch to native fallback
        const st = stRef.current;
        if (scroller.scrollTop > 30 && (!st || st.progress === 0)) {
          st?.kill();
          stRef.current = null;
          fallbackActive = true;
          syncFallbackProgress();
        }
      };

      stRef.current = ScrollTrigger.create({
        id: 'cinematic-scroll',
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

      scroller.addEventListener('scroll', onNativeScroll, { passive: true });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          stRef.current?.refresh();
        });
      }

      return () => {
        scroller.removeEventListener('scroll', onNativeScroll);
        if (rafId) cancelAnimationFrame(rafId);
        stRef.current?.kill();
        stRef.current = null;
        tl.kill();
        tlRef.current = null;
      };
    },
    { scope: trackRef, dependencies: [reducedMotion] }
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

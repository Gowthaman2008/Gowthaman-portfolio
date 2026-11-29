import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useResponsive } from '@/hooks/useResponsive';

interface CustomCursorProps {
  /** Whether the scripted cinematic cursor is currently active */
  cinematicActive?: boolean;
}

/**
 * Optional subtle real-pointer follower active only when user moves mouse
 * on non-touch desktop devices and reduced motion is not enabled.
 * Does NOT hijack the native cursor.
 */
export const CustomCursor: React.FC<CustomCursorProps> = ({ cinematicActive = false }) => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { isTouch, isMobile } = useResponsive();

  useEffect(() => {
    if (reduced || isTouch || isMobile || cinematicActive) return;
    const el = dotRef.current;
    if (!el) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      el.style.transform = `translate3d(${curX - 6}px, ${curY - 6}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reduced, isTouch, isMobile, cinematicActive]);

  if (reduced || isTouch || isMobile || cinematicActive) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 h-3 w-3 rounded-full border border-[#7047FF] bg-[#7047FF]/25 opacity-0 transition-opacity duration-200"
    />
  );
};

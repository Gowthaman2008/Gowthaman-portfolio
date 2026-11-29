import { EASE } from './easing';

export function animateHorizontalBlurIn(
  tl: gsap.core.Timeline,
  target: gsap.TweenTarget,
  position: gsap.Position,
  options?: { fromX?: number; duration?: number; blur?: number }
) {
  const fromX = options?.fromX ?? 140;
  const duration = options?.duration ?? 0.55;
  const blur = options?.blur ?? 14;

  tl.fromTo(
    target,
    { x: fromX, opacity: 0, filter: `blur(${blur}px)` },
    {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration,
      ease: EASE.outCrisp,
    },
    position
  );
}

export function animateHorizontalBlurOut(
  tl: gsap.core.Timeline,
  target: gsap.TweenTarget,
  position: gsap.Position,
  options?: { toX?: number; duration?: number; blur?: number }
) {
  const toX = options?.toX ?? -140;
  const duration = options?.duration ?? 0.4;
  const blur = options?.blur ?? 14;

  tl.to(
    target,
    {
      x: toX,
      opacity: 0,
      filter: `blur(${blur}px)`,
      duration,
      ease: EASE.smooth,
    },
    position
  );
}

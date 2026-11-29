import { EASE } from './easing';

export function transitionBackground(
  tl: gsap.core.Timeline,
  target: gsap.TweenTarget,
  toBg: string,
  toColor: string,
  position: gsap.Position,
  duration = 0.45
) {
  tl.to(
    target,
    {
      background: toBg,
      color: toColor,
      duration,
      ease: EASE.smooth,
    },
    position
  );
}

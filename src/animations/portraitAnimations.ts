import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { EASE } from './easing';

gsap.registerPlugin(DrawSVGPlugin);

export function createPortraitDrawTween(
  outlinePath: SVGPathElement,
  duration = 1.65
): gsap.core.Tween {
  return gsap.fromTo(
    outlinePath,
    { drawSVG: '0%' },
    {
      drawSVG: '100%',
      duration,
      ease: EASE.smooth,
    }
  );
}

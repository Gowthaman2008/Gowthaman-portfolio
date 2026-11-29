import React from 'react';
import { PORTRAIT_PATH_DATA, PORTRAIT_VIEWBOX } from '@/data/portraitPath';

interface PortraitMaskProps {
  className?: string;
  outlineRef?: React.RefObject<SVGPathElement | null>;
  fillRef?: React.RefObject<SVGPathElement | null>;
  showOutline?: boolean;
  showFill?: boolean;
}

/**
 * Reusable portrait component using the exact supplied SVG vector path
 * for both the purple stroke-draw stage and the solid black fill stage.
 * Preserves the 1122:1402 aspect ratio without distortion.
 */
export const PortraitMask: React.FC<PortraitMaskProps> = ({
  className = '',
  outlineRef,
  fillRef,
  showOutline = true,
  showFill = true,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={PORTRAIT_VIEWBOX}
      className={`aspect-[1122/1402] select-none ${className}`}
      role="img"
      aria-label="Gowthaman portrait silhouette"
    >
      {showFill && (
        <path
          ref={fillRef}
          d={PORTRAIT_PATH_DATA}
          fill="#0B090E"
          fillRule="evenodd"
        />
      )}
      {showOutline && (
        <path
          ref={outlineRef}
          d={PORTRAIT_PATH_DATA}
          fill="none"
          stroke="#7047FF"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

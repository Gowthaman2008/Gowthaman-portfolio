import React from 'react';

interface SVGConnectorProps {
  className?: string;
}

/**
 * Curved Bezier SVG connector with circular anchor points between workflow stages.
 */
export const SVGConnector: React.FC<SVGConnectorProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 88 28"
      fill="none"
      className={`h-7 w-16 sm:w-20 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M 4 14 C 24 2, 34 2, 44 14 C 54 26, 64 26, 84 14"
        stroke="#7047FF"
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="4" cy="14" r="3" fill="#FAF9FC" stroke="#7047FF" strokeWidth="1.5" />
      <circle cx="84" cy="14" r="3" fill="#7047FF" />
    </svg>
  );
};

import React from 'react';
import { PORTRAIT_PATH_DATA, PORTRAIT_VIEWBOX } from '@/data/portraitPath';

/**
 * Sample anchor points along the portrait contour for the vector pen-tool effect.
 */
const ANCHOR_POINTS = [
  { x: 781, y: 243 },
  { x: 643, y: 210 },
  { x: 537, y: 238 },
  { x: 432, y: 328 },
  { x: 373, y: 454 },
  { x: 368, y: 561 },
  { x: 399, y: 678 },
  { x: 320, y: 806 },
  { x: 149, y: 947 },
  { x: 45, y: 1180 },
  { x: 250, y: 1247 },
  { x: 789, y: 1247 },
  { x: 975, y: 1208 },
  { x: 893, y: 1012 },
  { x: 661, y: 883 },
  { x: 848, y: 744 },
  { x: 916, y: 648 },
  { x: 1007, y: 545 },
  { x: 959, y: 450 },
  { x: 868, y: 320 },
];

/**
 * Scene 03 — Portrait SVG Drawing
 * Draws the exact supplied portrait-outline.svg path in purple (#7047FF),
 * animates Bezier anchor points and a virtual pen-tool cursor along the path,
 * then fills with solid black (#0B090E) and settles at bottom center.
 */
export const PortraitDrawScene: React.FC = () => {
  return (
    <div
      data-scene="portrait-draw"
      className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden opacity-0"
    >
      {/* Top-left vector metadata */}
      <div
        data-portrait-meta
        className="absolute top-16 sm:top-20 left-6 sm:left-16 md:left-24 font-mono text-[10px] sm:text-[11px] text-[#77737D] opacity-0"
        aria-hidden="true"
      >
        <div>Vector · gowthaman.svg</div>
        <div data-portrait-points className="mt-0.5 text-[#7047FF]">
          0 points
        </div>
      </div>

      {/* Portrait SVG Container positioned at bottom center */}
      <div
        data-portrait-stage
        className="relative w-[112vw] max-w-[460px] sm:w-[82vw] sm:max-w-[500px] md:max-w-[560px] lg:max-w-[600px] aspect-[1122/1402] translate-y-[2%] sm:translate-y-[6%]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={PORTRAIT_VIEWBOX}
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Gowthaman portrait vector drawing"
        >
          {/* Solid black fill layer (revealed after outline finishes) */}
          <path
            data-portrait-fill
            d={PORTRAIT_PATH_DATA}
            fill="#0B090E"
            fillRule="evenodd"
            opacity="0"
          />

          {/* Purple SVG outline path */}
          <path
            data-portrait-outline
            d={PORTRAIT_PATH_DATA}
            fill="none"
            stroke="#7047FF"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Bezier anchor points & control handles */}
          <g data-portrait-anchors opacity="0">
            {ANCHOR_POINTS.map((pt, i) => (
              <g key={i} data-anchor-node className="opacity-0">
                <line
                  x1={pt.x - 18}
                  y1={pt.y - 10}
                  x2={pt.x + 18}
                  y2={pt.y + 10}
                  stroke="#7047FF"
                  strokeWidth="1.5"
                  opacity="0.55"
                />
                <circle cx={pt.x - 18} cy={pt.y - 10} r="3.5" fill="#7047FF" />
                <circle cx={pt.x + 18} cy={pt.y + 10} r="3.5" fill="#7047FF" />
                <rect
                  x={pt.x - 5}
                  y={pt.y - 5}
                  width="10"
                  height="10"
                  fill="#FAF9FC"
                  stroke="#7047FF"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>

          {/* Virtual Pen Tool Cursor following path */}
          <g data-pen-cursor opacity="0">
            <path
              d="M0 0 L12 30 L18 22 L28 32 L32 28 L22 18 L30 12 Z"
              fill="#0B090E"
              stroke="#FAF9FC"
              strokeWidth="2"
              transform="scale(0.85)"
            />
            <rect
              x="26"
              y="22"
              width="74"
              height="28"
              rx="6"
              fill="#0B090E"
            />
            <text
              x="63"
              y="40"
              textAnchor="middle"
              fill="#FAF9FC"
              fontSize="14"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              Pen P
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};

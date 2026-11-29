import React, { useState } from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

interface ToggleSceneProps {
  interactive?: boolean;
}

/**
 * Scene 07 — Interactive Functionality Toggle
 * Dark mode (#07040A), centered toggle switch:
 * OFF: "Just pretty." -> ON: "Pretty + functional." (with purple +)
 * Expanding white circular knob wipes back into the light canvas.
 */
export const ToggleScene: React.FC<ToggleSceneProps> = ({ interactive = false }) => {
  const [manualOn, setManualOn] = useState(false);

  const handleToggle = () => {
    if (!interactive) return;
    setManualOn((prev) => !prev);
  };

  return (
    <div
      data-scene="toggle"
      className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden px-4 opacity-0"
    >
      <div className="mb-4 font-mono text-[11px] sm:text-xs tracking-[0.14em] text-[#FAF9FC]/55">
        Toggle / Design mode
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <span
          data-toggle-off-label
          className={`font-mono text-xs sm:text-sm tracking-widest uppercase transition-colors ${
            manualOn ? 'text-[#FAF9FC]/35' : 'text-[#FAF9FC]/75'
          }`}
        >
          OFF
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={manualOn}
          aria-label="Toggle design functionality mode"
          onClick={handleToggle}
          data-toggle-track
          className={`relative flex h-20 w-36 sm:h-24 sm:w-44 items-center rounded-full p-2 transition-colors duration-300 cursor-pointer ${
            manualOn ? 'bg-[#7047FF]' : 'bg-[#2C2831]'
          }`}
        >
          <span
            data-toggle-knob
            className={`relative z-10 h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-[#FAF9FC] shadow-lg transition-transform duration-300 ${
              manualOn ? 'translate-x-16 sm:translate-x-20' : 'translate-x-0'
            }`}
          />
        </button>

        <span
          data-toggle-on-label
          className={`font-mono text-xs sm:text-sm tracking-widest uppercase transition-colors ${
            manualOn ? 'text-[#7047FF]' : 'text-[#FAF9FC]/35'
          }`}
        >
          ON
        </span>
      </div>

      {/* Caption */}
      <div className="relative mt-6 h-10 flex items-center justify-center text-center">
        <p
          data-toggle-text-off
          className={`font-sans text-xl sm:text-3xl font-bold tracking-tight text-[#FAF9FC]/45 transition-opacity ${
            manualOn ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Just pretty.
        </p>
        <p
          data-toggle-text-on
          className={`absolute whitespace-nowrap font-sans text-xl sm:text-3xl font-bold tracking-tight text-[#FAF9FC] transition-opacity ${
            manualOn ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Pretty <span className="text-[#7047FF]">+</span> functional.
        </p>
      </div>

      {/* Virtual cursor clicking the toggle */}
      <div
        data-toggle-cursor
        className="pointer-events-none absolute top-[62%] left-[62%] z-30 flex items-start gap-1 opacity-0"
        aria-hidden="true"
      >
        <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
          <path
            d="M2 2L8.5 19L11.2 11.5L18.5 9L2 2Z"
            fill="#7047FF"
            stroke="#FAF9FC"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span className="mt-3 rounded-full bg-[#7047FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white">
          {PORTFOLIO_CONFIG.identity.displayName}
        </span>
      </div>

      {/* Circular wipe expanding from center to cover viewport */}
      <div
        data-toggle-wipe
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-40 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4F1F7] scale-0 opacity-0"
      />
    </div>
  );
};

import React from 'react';
import { SelectionBox } from '@/components/shared/SelectionBox';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Scene 02 — HELLO Design Canvas
 * Oversized black HELLO + purple period, dashed alignment guides,
 * measurement labels, Figma selection box with 8 handles, and virtual cursor.
 */
export const HelloScene: React.FC = () => {
  const letters = ['H', 'E', 'L', 'L', 'O'];

  return (
    <div
      data-scene="hello"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-0"
    >
      {/* Alignment guides & measurement labels */}
      <div data-hello-guides className="absolute inset-0 opacity-0" aria-hidden="true">
        <div className="absolute left-0 right-0 top-[38%] border-t border-dashed border-[#0B090E]/18" />
        <div className="absolute left-0 right-0 top-[62%] border-t border-dashed border-[#0B090E]/18" />
        <div className="absolute top-0 bottom-0 left-[18%] sm:left-[26%] border-l border-dashed border-[#0B090E]/18" />
        <div className="absolute top-0 bottom-0 right-[18%] sm:right-[26%] border-l border-dashed border-[#0B090E]/18" />
        <span className="absolute top-[35%] left-[19%] sm:left-[27%] font-mono text-[10px] text-[#77737D]">
          811 px
        </span>
        <span className="hidden sm:inline absolute top-[49%] left-[14%] md:left-[21%] font-mono text-[10px] text-[#77737D]">
          192 px
        </span>
      </div>

      {/* HELLO. Typography + Selection Box */}
      <div
        data-hello-wrapper
        className="relative px-4 sm:px-8 py-2 sm:py-4 flex items-baseline justify-center"
      >
        <h1 className="heading-editorial flex items-baseline text-[clamp(3.75rem,14vw,10.5rem)] tracking-[-0.05em]">
          {letters.map((char, idx) => (
            <span
              key={idx}
              data-hello-char
              className="inline-block opacity-0"
            >
              {char}
            </span>
          ))}
          <span
            data-hello-dot
            className="inline-block text-[#7047FF] opacity-0"
          >
            .
          </span>
        </h1>

        {/* Marquee drag box */}
        <div
          data-hello-marquee
          className="absolute -top-4 left-2 h-16 w-0 border border-[#7047FF] bg-[#7047FF]/10 opacity-0"
          aria-hidden="true"
        />

        {/* Figma selection box */}
        <div data-hello-selection className="absolute inset-0 opacity-0">
          <SelectionBox label="Frame · Hello" dimensions="1009 × 320" />
        </div>
      </div>

      {/* Virtual designer cursor with GOWTHAMAN label */}
      <div
        data-hello-cursor
        className="absolute top-[55%] left-[55%] z-20 flex items-start gap-1 opacity-0"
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
        <span className="mt-3 rounded-full bg-[#7047FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white shadow-sm">
          {PORTFOLIO_CONFIG.identity.displayName}
        </span>
      </div>
    </div>
  );
};

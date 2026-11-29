import React from 'react';

/**
 * Scene 05 — Profession Reveal
 * Massive stacked typography:
 * FULL STACK
 * DEVELOPER. (with purple period)
 * Horizontal slide with directional motion blur + Figma markers.
 */
export const ProfessionScene: React.FC = () => {
  return (
    <div
      data-scene="profession"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-0"
    >
      <div className="relative z-10 w-full max-w-6xl px-4 sm:px-8">
        {/* Figma style badge */}
        <div
          data-prof-badge-top
          className="mb-2 inline-block rounded-[2px] bg-[#7047FF] px-2 py-0.5 font-mono text-[10px] font-medium text-white opacity-0"
        >
          H1 · 170 / Black
        </div>

        <div data-prof-line-1 className="overflow-visible">
          <h2 className="heading-editorial text-[clamp(1.85rem,8.5vw,8.25rem)] text-[#0B090E] whitespace-nowrap">
            FULL STACK
          </h2>
        </div>

        <div className="mt-1 sm:mt-2 flex items-center gap-3">
          <span
            data-prof-badge-left
            className="hidden sm:inline-block rounded-[2px] bg-[#7047FF] px-2 py-0.5 font-mono text-[10px] font-medium text-white opacity-0 shrink-0"
          >
            Auto layout · H
          </span>
          <div data-prof-line-2 className="overflow-visible">
            <h2 className="heading-editorial text-[clamp(1.85rem,8.5vw,8.25rem)] text-[#0B090E] whitespace-nowrap">
              DEVELOPER<span className="text-[#7047FF]">.</span>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

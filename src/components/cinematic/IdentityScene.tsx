import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Scene 04 — Personal Identity Reveal
 * Displays I'M / GOWTHAMAN / FULL STACK DEVELOPER · 1 YEAR
 * Uses mix-blend-difference with #FAF9FC over the #0B090E portrait silhouette
 * and #F4F1F7 canvas so lettering is crisp black outside the silhouette and
 * crisp white inside the silhouette with guaranteed alignment at every viewport.
 */
export const IdentityScene: React.FC = () => {
  return (
    <div
      data-scene="identity"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden opacity-0 mix-blend-difference"
    >
      <div className="w-full max-w-6xl px-4 text-center">
        <div
          data-identity-im
          className="mb-1 sm:mb-2 text-left pl-[4%] sm:pl-[8%] font-sans text-sm sm:text-xl md:text-2xl font-black tracking-[0.06em] text-[#FAF9FC] opacity-0"
        >
          I&apos;M
        </div>

        <div
          data-identity-name
          className="heading-editorial text-[clamp(2.4rem,11vw,8.5rem)] text-[#FAF9FC] whitespace-nowrap"
        >
          {PORTFOLIO_CONFIG.identity.displayName}
        </div>

        <div
          data-identity-sub
          className="mt-2 sm:mt-4 font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.18em] text-[#FAF9FC]/90 uppercase opacity-0"
        >
          {PORTFOLIO_CONFIG.identity.role} · {PORTFOLIO_CONFIG.identity.experienceLabel}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Scene 10 — Professional Editorial Composition
 * Full-screen editorial typography with oversized name, thin horizontal divider,
 * compact supporting uppercase roles, Creare Mind CTO badge, and dynamic 1 YEAR. counter.
 */
export const EditorialScene: React.FC = () => {
  return (
    <div
      data-scene="editorial"
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden px-6 sm:px-12 md:px-20 opacity-0"
    >
      <div data-editorial-container className="w-full max-w-6xl">
        {/* Top oversized name */}
        <h2
          data-editorial-name
          className="heading-editorial text-[clamp(2.5rem,9vw,7.5rem)] text-[#0B090E]"
        >
          {PORTFOLIO_CONFIG.identity.displayName}
        </h2>

        {/* Thin horizontal divider */}
        <div
          data-editorial-divider
          className="my-4 sm:my-6 h-[1.5px] w-full origin-left bg-[#0B090E]/25"
        />

        {/* Role & Domains row */}
        <div
          data-editorial-roles
          className="flex flex-wrap items-center justify-between gap-2 font-sans text-sm sm:text-xl md:text-2xl font-extrabold tracking-tight text-[#0B090E] uppercase"
        >
          <span>{PORTFOLIO_CONFIG.identity.role}</span>
          <span>
            WEB <span className="text-[#7047FF]">/</span> APP{' '}
            <span className="text-[#7047FF]">/</span> AI
          </span>
        </div>

        {/* Supporting uppercase metadata */}
        <p
          data-editorial-meta
          className="mt-2 sm:mt-3 font-mono text-[10px] sm:text-xs tracking-[0.14em] text-[#77737D] uppercase"
        >
          {PORTFOLIO_CONFIG.company.positionShort} · {PORTFOLIO_CONFIG.identity.education}
        </p>

        {/* Bottom row: Purple pill + 1 YEAR. counter */}
        <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-between gap-6">
          <div
            data-editorial-badge
            className="inline-flex items-center rounded-full bg-[#7047FF] px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
          >
            {PORTFOLIO_CONFIG.company.name} · CTO
          </div>

          <div data-editorial-years className="relative text-right">
            <div className="heading-editorial text-[clamp(2.75rem,8vw,6.25rem)] text-[#0B090E]">
              <span data-year-count>1</span> YEAR<span className="text-[#7047FF]">.</span>
            </div>
            <svg
              viewBox="0 0 260 14"
              fill="none"
              className="mt-1 w-full h-3 overflow-visible"
              aria-hidden="true"
            >
              <path
                data-editorial-underline
                d="M 2 9 Q 80 3, 150 7 T 258 5"
                stroke="#7047FF"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

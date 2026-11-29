import React from 'react';
import { ArrowDown, Mail, RotateCcw } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

interface FinalSceneProps {
  onExplore: () => void;
  onReplay: () => void;
  onContact: () => void;
}

/**
 * Scene 11 — Final Cinematic Identity
 * Holds on the centered final identity with typewriter tagline and purple blinking cursor,
 * plus minimal editorial action controls.
 */
export const FinalScene: React.FC<FinalSceneProps> = ({
  onExplore,
  onReplay,
  onContact,
}) => {
  return (
    <div
      data-scene="final"
      className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden px-4 text-center opacity-0"
    >
      <div className="max-w-4xl">
        <h2
          data-final-name
          className="heading-editorial text-[clamp(2.5rem,9.5vw,7rem)] text-[#0B090E]"
        >
          {PORTFOLIO_CONFIG.identity.displayName}
          <span className="text-[#7047FF]">.</span>
        </h2>

        <p
          data-final-role
          className="mt-3 sm:mt-4 font-mono text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.2em] text-[#0B090E] uppercase"
        >
          {PORTFOLIO_CONFIG.identity.role}
        </p>

        <p
          data-final-company
          className="mt-1 font-mono text-[10px] sm:text-xs tracking-[0.18em] text-[#7047FF] uppercase"
        >
          {PORTFOLIO_CONFIG.company.positionShort}
        </p>

        <p
          data-final-domains
          className="mt-2 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#77737D] uppercase"
        >
          WEB · APP · AI · AUTOMATION
        </p>

        {/* Tagline typewriter */}
        <div className="mt-6 sm:mt-8 flex items-center justify-center font-sans text-base sm:text-xl md:text-2xl font-medium text-[#0B090E]/80">
          <span data-final-tagline>{PORTFOLIO_CONFIG.identity.tagline}</span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-5 sm:h-6 w-[2px] bg-[#7047FF] animate-cursor-blink"
          />
        </div>

        {/* Minimal controls */}
        <div
          data-final-actions
          className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B090E] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#FAF9FC] transition hover:bg-[#7047FF] cursor-pointer"
          >
            <span>Explore portfolio</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-[#0B090E]/20 bg-transparent px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#0B090E] transition hover:border-[#7047FF] hover:text-[#7047FF] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay introduction</span>
          </button>

          <button
            type="button"
            onClick={onContact}
            className="inline-flex items-center gap-2 rounded-full border border-[#0B090E]/20 bg-transparent px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#0B090E] transition hover:border-[#7047FF] hover:text-[#7047FF] cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Get in touch</span>
          </button>
        </div>

        <div className="mt-5">
          <a
            href={`mailto:${PORTFOLIO_CONFIG.identity.email}`}
            className="font-mono text-xs tracking-wider text-[#77737D] transition hover:text-[#7047FF]"
          >
            {PORTFOLIO_CONFIG.identity.email}
          </a>
        </div>
      </div>
    </div>
  );
};

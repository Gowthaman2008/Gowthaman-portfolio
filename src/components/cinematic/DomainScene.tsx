import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Scene 06 — Development Domains
 * WEB / APP / AI with purple slash separators
 * Subtitle: FULL STACK · MOBILE · ARTIFICIAL INTELLIGENCE
 * Portrait stays blurred in the background while text remains crisp.
 */
export const DomainScene: React.FC = () => {
  return (
    <div
      data-scene="domain"
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-4 text-center opacity-0"
    >
      <div data-domain-title className="relative z-20">
        <h2 className="heading-editorial text-[clamp(2.15rem,9.5vw,9rem)] text-[#0B090E] whitespace-nowrap">
          WEB <span className="text-[#7047FF]">/</span> APP{' '}
          <span className="text-[#7047FF]">/</span> AI
        </h2>
      </div>

      <p
        data-domain-subtitle
        className="relative z-20 mt-3 sm:mt-5 font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.22em] text-[#0B090E]/75 uppercase"
      >
        {PORTFOLIO_CONFIG.identity.domainsSubtitle}
      </p>
    </div>
  );
};

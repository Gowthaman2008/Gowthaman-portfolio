import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Reusable Certifications & Awards section — hidden until actual data is supplied
 * in portfolio.ts.
 */
export const Certifications: React.FC = () => {
  const showCerts =
    PORTFOLIO_CONFIG.sectionVisibility.certifications && PORTFOLIO_CONFIG.certifications.length > 0;
  const showAwards =
    PORTFOLIO_CONFIG.sectionVisibility.awards && PORTFOLIO_CONFIG.awards.length > 0;

  if (!showCerts && !showAwards) {
    return null;
  }

  return (
    <section id="recognition" className="mx-auto max-w-6xl px-4 sm:px-8 py-20 border-b border-[#0B090E]/10">
      <h2 className="heading-editorial text-4xl text-[#0B090E]">
        RECOGNITION<span className="text-[#7047FF]">.</span>
      </h2>
    </section>
  );
};

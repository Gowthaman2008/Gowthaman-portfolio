import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#0B090E]/10 bg-[#F4F1F7] px-4 sm:px-8 py-8">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-[#77737D]">
        <span>
          © {PORTFOLIO_CONFIG.identity.year} {PORTFOLIO_CONFIG.identity.displayName}. ALL RIGHTS RESERVED.
        </span>
        <a
          href={`mailto:${PORTFOLIO_CONFIG.identity.email}`}
          className="lowercase text-[#0B090E]/75 transition hover:text-[#7047FF]"
        >
          {PORTFOLIO_CONFIG.identity.email}
        </a>
        <span>
          {PORTFOLIO_CONFIG.company.positionShort}
        </span>
      </div>
    </footer>
  );
};

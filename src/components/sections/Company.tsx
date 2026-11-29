import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Company: React.FC = () => {
  return (
    <section
      id="creare-mind"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          05 / Creare Mind
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="rounded-3xl bg-[#0B090E] text-[#FAF9FC] p-8 sm:p-12 md:p-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <span className="inline-flex items-center rounded-full bg-[#7047FF] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
            {PORTFOLIO_CONFIG.company.position}
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FAF9FC]/50">
            DIGITAL DEVELOPMENT AGENCY
          </span>
        </div>

        <h2 className="heading-editorial text-[clamp(2.25rem,6.5vw,5.25rem)] text-[#FAF9FC]">
          {PORTFOLIO_CONFIG.company.name}
          <span className="text-[#7047FF]">.</span>
        </h2>

        <p className="mt-4 font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#FAF9FC]/90">
          {PORTFOLIO_CONFIG.company.headline}
        </p>

        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FAF9FC]/70">
          {PORTFOLIO_CONFIG.company.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {PORTFOLIO_CONFIG.services.map((s) => (
            <span
              key={s.id}
              className="rounded-full border border-[#FAF9FC]/15 px-3.5 py-1.5 font-mono text-[11px] text-[#FAF9FC]/80"
            >
              {s.name}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={PORTFOLIO_CONFIG.company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#FAF9FC] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#0B090E] transition hover:bg-[#7047FF] hover:text-white"
          >
            <span>Visit crearemind.in</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PORTFOLIO_CONFIG.identity.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#FAF9FC]/25 px-6 py-3 font-mono text-xs tracking-wider text-[#FAF9FC]/90 transition hover:border-[#7047FF] hover:text-white"
          >
            <span>{PORTFOLIO_CONFIG.identity.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

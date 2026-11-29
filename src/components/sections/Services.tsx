import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          02 / Services
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="heading-editorial text-[clamp(2rem,5vw,4rem)] text-[#0B090E]">
          WHAT I BUILD<span className="text-[#7047FF]">.</span>
        </h2>
        <p className="max-w-md text-sm sm:text-base text-[#77737D]">
          Seven specialized disciplines spanning full-stack engineering, mobile platforms, UI/UX design, and AI automation.
        </p>
      </div>

      <div className="divide-y divide-[#0B090E]/12 border-t border-b border-[#0B090E]/12">
        {PORTFOLIO_CONFIG.services.map((service) => (
          <div
            key={service.id}
            className="group grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-3 md:gap-6 py-6 sm:py-7 transition-colors hover:bg-[#FAF9FC] px-2 sm:px-4 rounded-lg"
          >
            <div className="md:col-span-2 font-mono text-xs text-[#77737D] group-hover:text-[#7047FF] transition-colors">
              {service.index}
            </div>
            <div className="md:col-span-4">
              <h3 className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B090E] group-hover:text-[#7047FF] transition-colors">
                {service.name}
              </h3>
            </div>
            <div className="md:col-span-5 text-sm sm:text-base text-[#0B090E]/75">
              {service.description}
            </div>
            <div className="hidden md:flex md:col-span-1 justify-end">
              <ArrowUpRight className="h-5 w-5 text-[#0B090E]/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7047FF]" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

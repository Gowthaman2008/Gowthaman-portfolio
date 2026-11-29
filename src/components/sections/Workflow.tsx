import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Workflow: React.FC = () => {
  return (
    <section
      id="process"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          04 / Development Process
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="mb-12">
        <h2 className="heading-editorial text-[clamp(2rem,5vw,4rem)] text-[#0B090E]">
          HOW I WORK<span className="text-[#7047FF]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PORTFOLIO_CONFIG.workflow.map((stage) => (
          <div
            key={stage.number}
            className="group rounded-2xl border border-[#0B090E]/12 bg-[#FAF9FC] p-6 transition-all hover:border-[#7047FF]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#7047FF]">
                {stage.step}
              </span>
              <span className="h-2.5 w-2.5 rounded-full border border-[#7047FF] bg-transparent transition-colors group-hover:bg-[#7047FF]" />
            </div>
            <h3 className="font-sans text-xl font-extrabold tracking-tight text-[#0B090E]">
              {stage.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#77737D]">
              {stage.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

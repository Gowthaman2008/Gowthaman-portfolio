import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          01 / About
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="heading-editorial text-[clamp(2rem,4.8vw,3.75rem)] text-[#0B090E]">
            TECHNOLOGY <span className="text-[#7047FF]">+</span> DESIGN
            <span className="text-[#7047FF]">.</span>
          </h2>

          <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#0B090E]/80">
            {PORTFOLIO_CONFIG.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-[#77737D]">
            <span>Education: {PORTFOLIO_CONFIG.identity.education}</span>
            <a
              href={`mailto:${PORTFOLIO_CONFIG.identity.email}`}
              className="lowercase text-[#0B090E] underline decoration-[#7047FF]/50 underline-offset-4 transition hover:text-[#7047FF]"
            >
              {PORTFOLIO_CONFIG.identity.email}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {PORTFOLIO_CONFIG.about.stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-[#0B090E]/12 bg-[#FAF9FC] p-4 rounded-xl"
              >
                <div className="font-sans text-xl sm:text-2xl font-black text-[#0B090E]">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#77737D]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 sm:w-72 md:w-80 aspect-square overflow-hidden rounded-2xl border border-[#0B090E]/10 bg-[#FAF9FC]">
            <img
              src={PORTFOLIO_CONFIG.portraitAssets.photo}
              alt={`${PORTFOLIO_CONFIG.identity.fullName} — ${PORTFOLIO_CONFIG.identity.role}`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

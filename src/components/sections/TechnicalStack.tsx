import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const TechnicalStack: React.FC = () => {
  const marqueeItems = [...PORTFOLIO_CONFIG.allSkills, ...PORTFOLIO_CONFIG.allSkills];

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24 border-b border-[#0B090E]/10"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          03 / Technical Stack
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="heading-editorial text-[clamp(2rem,5vw,4rem)] text-[#0B090E]">
          23 TECHNOLOGIES<span className="text-[#7047FF]">.</span>
        </h2>
        <p className="max-w-md text-sm sm:text-base text-[#77737D]">
          Production tools and frameworks across frontend, backend, databases, mobile, AI, and cloud infrastructure.
        </p>
      </div>

      {/* Horizontal Marquee */}
      <div className="mb-14 overflow-hidden border-y border-[#0B090E]/10 py-4 bg-[#FAF9FC]/60">
        <div className="animate-marquee flex items-center gap-8">
          {marqueeItems.map((skill, idx) => (
            <div
              key={`${skill.name}-${idx}`}
              className="flex items-center gap-2.5 shrink-0 font-mono text-xs uppercase tracking-wider text-[#0B090E]/75"
            >
              <svg
                viewBox={skill.viewBox || '0 0 24 24'}
                className="h-4 w-4 fill-current text-[#7047FF]"
                aria-hidden="true"
              >
                <path d={skill.svgPath} />
              </svg>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 6 Organized Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_CONFIG.skillCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-2xl border border-[#0B090E]/12 bg-[#FAF9FC] p-6"
          >
            <h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#7047FF]">
              {category.title}
            </h3>

            <ul className="grid grid-cols-1 gap-2.5">
              {category.items.map((item) => (
                <li
                  key={item.name}
                  className="group flex items-center gap-3 rounded-lg border border-transparent px-2.5 py-2 transition-all hover:border-[#7047FF]/30 hover:bg-[#F4F1F7] hover:scale-[1.01]"
                >
                  <svg
                    viewBox={item.viewBox || '0 0 24 24'}
                    className="h-5 w-5 shrink-0 fill-current text-[#0B090E]/75 transition-colors group-hover:text-[#7047FF]"
                    aria-hidden="true"
                  >
                    <path d={item.svgPath} />
                  </svg>
                  <span className="font-sans text-sm font-semibold text-[#0B090E]">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

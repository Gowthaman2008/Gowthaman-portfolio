import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

/**
 * Reusable Projects section — hidden until actual project data is supplied
 * in portfolio.ts (sectionVisibility.projects = true and projects.length > 0).
 */
export const Projects: React.FC = () => {
  if (!PORTFOLIO_CONFIG.sectionVisibility.projects || PORTFOLIO_CONFIG.projects.length === 0) {
    return null;
  }

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-8 py-20 border-b border-[#0B090E]/10">
      <h2 className="heading-editorial text-4xl text-[#0B090E]">
        SELECTED WORK<span className="text-[#7047FF]">.</span>
      </h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_CONFIG.projects.map((proj) => (
          <article key={proj.id} className="rounded-2xl border border-[#0B090E]/12 bg-[#FAF9FC] p-6">
            <h3 className="font-sans text-xl font-bold text-[#0B090E]">{proj.title}</h3>
            <p className="mt-2 text-sm text-[#77737D]">{proj.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

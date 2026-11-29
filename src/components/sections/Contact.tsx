import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export const Contact: React.FC = () => {
  const enabledSocials = PORTFOLIO_CONFIG.socials.filter((s) => s.enabled && s.url);

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 sm:px-8 py-14 sm:py-24"
    >
      <div className="mb-10 flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7047FF]">
          06 / Contact
        </span>
        <span className="h-[1px] flex-1 bg-[#0B090E]/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <h2 className="heading-editorial text-[clamp(2.5rem,6vw,5rem)] text-[#0B090E]">
            LET&apos;S BUILD SOMETHING<span className="text-[#7047FF]">.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base sm:text-xl text-[#77737D]">
            Have an idea? Let&apos;s turn it into digital reality.
          </p>

          <div className="mt-8">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.identity.email}`}
              className="inline-flex items-center gap-3 rounded-full bg-[#0B090E] px-6 py-3.5 font-mono text-xs sm:text-sm uppercase tracking-wider text-[#FAF9FC] transition hover:bg-[#7047FF]"
            >
              <Mail className="h-4 w-4" />
              <span>{PORTFOLIO_CONFIG.identity.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="divide-y divide-[#0B090E]/12 border-t border-b border-[#0B090E]/12">
            {enabledSocials.map((item) => {
              const isExternal = item.url.startsWith('http');
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between py-4 px-2 transition-colors hover:text-[#7047FF]"
                >
                  <span className="font-sans text-base sm:text-lg font-bold text-[#0B090E] group-hover:text-[#7047FF] transition-colors">
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#0B090E]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7047FF]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

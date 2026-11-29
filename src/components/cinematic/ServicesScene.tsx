import React from 'react';
import { SERVICES } from '@/data/services';

/**
 * Scene 08 — My Services
 * Showcases all 7 services with alternating light (#F4F1F7) and purple (#7D4AF7)
 * backgrounds, regular-weight verb + hand-drawn SVG underline + bold keyword,
 * numerical progress label (01 / 07 .. 07 / 07), and horizontal motion blur.
 */
export const ServicesScene: React.FC = () => {
  return (
    <div
      data-scene="services"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden opacity-0"
    >
      {SERVICES.map((service, idx) => {
        const isPurple = service.theme === 'purple';
        return (
          <div
            key={service.id}
            data-service-slide={idx}
            className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0 ${
              isPurple
                ? 'canvas-purple-bg text-[#FAF9FC]'
                : 'canvas-light-bg text-[#0B090E]'
            }`}
          >
            <div className="mb-3 font-mono text-[11px] sm:text-xs tracking-[0.2em] opacity-65">
              {service.index}
            </div>

            <h2 className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 text-[clamp(1.75rem,5.5vw,4.5rem)] tracking-[-0.035em] leading-tight">
              <span className="relative inline-block font-normal">
                {service.verb}
                {/* Hand-drawn SVG underline */}
                <svg
                  viewBox="0 0 200 14"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full h-3 overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    data-service-underline
                    d="M 2 9 Q 55 2, 105 8 T 198 6"
                    stroke={isPurple ? '#FAF9FC' : '#7047FF'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-black">{service.keyword}</span>
            </h2>
          </div>
        );
      })}
    </div>
  );
};

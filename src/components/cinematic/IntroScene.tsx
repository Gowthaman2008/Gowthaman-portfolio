import React from 'react';
import { ArrowDown } from 'lucide-react';

/**
 * Scene 01 — Cinematic Opening
 * Dark gradient canvas with thin alignment guides, blinking typing cursor,
 * and a subtle scroll-down indication that fades out as scrolling begins.
 */
export const IntroScene: React.FC = () => {
  return (
    <div
      data-scene="intro"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      {/* Thin alignment guides */}
      <div
        data-intro-guides
        className="absolute inset-0 opacity-40"
        aria-hidden="true"
      >
        <div className="absolute left-0 right-0 top-[36%] border-t border-dashed border-current/20" />
        <div className="absolute left-0 right-0 top-[64%] border-t border-dashed border-current/20" />
        <div className="absolute top-0 bottom-0 left-[22%] border-l border-dashed border-current/20" />
        <div className="absolute top-0 bottom-0 right-[22%] border-l border-dashed border-current/20" />
      </div>

      {/* Initial blinking typing cursor */}
      <div
        data-intro-cursor
        className="h-14 sm:h-20 md:h-28 w-[3px] sm:w-1 bg-[#7047FF] animate-cursor-blink"
        aria-hidden="true"
      />

      {/* Subtle Scroll Down Indication */}
      <div
        data-intro-scroll-hint
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#FAF9FC]/70"
      >
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] whitespace-nowrap">
          Scroll down
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#7047FF]/50 bg-[#7047FF]/10 text-[#7047FF] animate-bounce">
          <ArrowDown className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
};

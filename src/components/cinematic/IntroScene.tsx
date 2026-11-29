import React from 'react';

/**
 * Scene 01 — Cinematic Opening
 * Dark gradient canvas with thin alignment guides and blinking typing cursor
 * that transitions into Scene 02 (HELLO.) as letters are typed.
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
    </div>
  );
};

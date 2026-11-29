import React from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export type CornerTheme = 'dark' | 'light' | 'purple';

interface CornerMetadataProps {
  theme: CornerTheme;
  timecode: string;
  sceneLabel?: string;
}

export const CornerMetadata: React.FC<CornerMetadataProps> = ({
  theme,
  timecode,
  sceneLabel,
}) => {
  const textColor =
    theme === 'dark' || theme === 'purple'
      ? 'text-[#FAF9FC]/60'
      : 'text-[#0B090E]/55';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-40 flex flex-col justify-between p-4 sm:p-6 md:p-8 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase transition-colors duration-300 ${textColor}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-medium">{PORTFOLIO_CONFIG.identity.displayName}®</span>
        <span className="hidden xs:inline sm:inline text-right">
          {PORTFOLIO_CONFIG.identity.role}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="tabular-nums">
          {timecode}
          {sceneLabel ? <span className="hidden sm:inline"> · {sceneLabel}</span> : null}
        </span>
        <span className="hidden sm:inline text-right">
          PORTFOLIO — {PORTFOLIO_CONFIG.identity.year}
        </span>
      </div>
    </div>
  );
};

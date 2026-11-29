import React from 'react';

interface SelectionBoxProps {
  label?: string;
  dimensions?: string;
  className?: string;
  showHandles?: boolean;
}

export const SelectionBox: React.FC<SelectionBoxProps> = ({
  label = 'Frame · Hello',
  dimensions = '1009 × 320',
  className = '',
  showHandles = true,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 border-[1.5px] border-[#7047FF] ${className}`}
    >
      {/* Top-left frame tag */}
      <div className="absolute -top-6 left-0 bg-[#7047FF] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide text-white rounded-[2px] whitespace-nowrap">
        {label}
      </div>

      {/* Bottom-center dimensions tag */}
      {dimensions && (
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#7047FF] px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide text-white rounded-[2px] whitespace-nowrap">
          {dimensions}
        </div>
      )}

      {/* 8 selection handles */}
      {showHandles && (
        <>
          <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#7047FF] bg-white" />
          <span className="absolute top-1/2 -left-1 -translate-y-1/2 h-2 w-2 border border-[#7047FF] bg-white" />
        </>
      )}
    </div>
  );
};

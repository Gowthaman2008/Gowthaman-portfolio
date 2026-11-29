import React from 'react';
import { WORKFLOW_STAGES } from '@/data/workflow';
import { SVGConnector } from '@/components/shared/SVGConnector';

/**
 * Scene 09 — How I Work
 * Horizontally sliding pill-shaped workflow stages connected by curved Bezier
 * purple SVG connectors with circular anchor points.
 */
export const WorkflowScene: React.FC = () => {
  return (
    <div
      data-scene="workflow"
      className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center overflow-hidden px-6 sm:px-12 md:px-20 opacity-0"
    >
      {/* Section Header */}
      <div className="mb-10 sm:mb-14">
        <h2 className="relative inline-block font-sans text-2xl sm:text-4xl font-semibold tracking-tight text-[#0B090E]">
          How I work
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-0 h-[2.5px] w-full rounded-full bg-[#7047FF]"
          />
        </h2>
      </div>

      {/* Horizontal Sliding Workflow Track */}
      <div className="relative w-full overflow-visible">
        <div
          data-workflow-track
          className="flex items-center gap-0 will-change-transform"
        >
          {WORKFLOW_STAGES.map((stage, idx) => (
            <React.Fragment key={stage.number}>
              <div
                data-workflow-stage={idx}
                className="flex shrink-0 flex-col items-start"
              >
                <span
                  data-workflow-step-label={idx}
                  className="mb-2 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#77737D]"
                >
                  {stage.step}
                </span>
                <div
                  data-workflow-pill={idx}
                  className="rounded-full border border-[#0B090E]/30 bg-transparent px-7 py-3.5 sm:px-10 sm:py-4.5 font-sans text-xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0B090E] whitespace-nowrap"
                >
                  {stage.title}
                </div>
              </div>

              {idx < WORKFLOW_STAGES.length - 1 && (
                <div className="mt-6 shrink-0 px-1 sm:px-2">
                  <SVGConnector />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

import React, { useRef } from 'react';
import { MasterTimeline } from './MasterTimeline';
import { CornerMetadata } from '@/components/shared/CornerMetadata';
import { FilmGrain } from '@/components/shared/FilmGrain';
import { CustomCursor } from '@/components/shared/CustomCursor';
import { useCinematicTimeline } from '@/hooks/useCinematicTimeline';

interface CinematicExperienceProps {
  onExplorePortfolio: () => void;
  onContactClick: () => void;
}

export const CinematicExperience: React.FC<CinematicExperienceProps> = ({
  onExplorePortfolio,
  onContactClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme, sceneLabel, timecode, replay } = useCinematicTimeline(containerRef);

  return (
    <section
      ref={containerRef}
      aria-label="Cinematic developer introduction"
      className="relative h-dvh w-full overflow-hidden"
    >
      {/* Animated Canvas Background */}
      <div
        data-cinematic-bg
        className="absolute inset-0 canvas-dark-intro-bg text-[#FAF9FC]"
      />

      {/* Film Grain + Light Vignette */}
      <FilmGrain />

      {/* Persistent Corner Metadata */}
      <CornerMetadata theme={theme} timecode={timecode} sceneLabel={sceneLabel} />

      {/* All 11 Scenes (Scroll-Controlled) */}
      <MasterTimeline
        toggleInteractive={true}
        onExplore={onExplorePortfolio}
        onReplay={replay}
        onContact={onContactClick}
      />

      {/* Optional subtle real pointer follower */}
      <CustomCursor cinematicActive={false} />
    </section>
  );
};

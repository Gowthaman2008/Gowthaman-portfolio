import React from 'react';
import { Pause, Play, RotateCcw, SkipForward, MousePointerClick } from 'lucide-react';
import type { CornerTheme } from './CornerMetadata';

interface PlaybackControlsProps {
  isPlaying: boolean;
  isComplete: boolean;
  mode: 'auto' | 'scroll';
  theme: CornerTheme;
  progress: number;
  onTogglePlay: () => void;
  onReplay: () => void;
  onSkip: () => void;
  onToggleMode: () => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  isComplete,
  mode,
  theme,
  progress,
  onTogglePlay,
  onReplay,
  onSkip,
  onToggleMode,
}) => {
  const isDarkSurface = theme === 'dark' || theme === 'purple';
  const pillClass = isDarkSurface
    ? 'bg-[#FAF9FC]/10 text-[#FAF9FC] border-[#FAF9FC]/20 hover:bg-[#FAF9FC]/20'
    : 'bg-[#0B090E]/5 text-[#0B090E] border-[#0B090E]/15 hover:bg-[#0B090E]/10';

  return (
    <div
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 py-1.5 backdrop-blur-sm transition-colors duration-300"
      style={{
        borderColor: isDarkSurface ? 'rgba(250,249,252,0.18)' : 'rgba(11,9,14,0.12)',
        backgroundColor: isDarkSurface ? 'rgba(11,9,14,0.55)' : 'rgba(244,241,247,0.72)',
      }}
      role="region"
      aria-label="Cinematic playback controls"
    >
      {mode === 'auto' && !isComplete && (
        <button
          type="button"
          onClick={onTogglePlay}
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition ${pillClass}`}
          aria-label={isPlaying ? 'Pause introduction' : 'Play introduction'}
        >
          {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
        </button>
      )}

      <button
        type="button"
        onClick={onReplay}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition ${pillClass}`}
        aria-label="Replay introduction"
      >
        <RotateCcw className="h-3 w-3" />
        <span className="hidden sm:inline">Replay</span>
      </button>

      <button
        type="button"
        onClick={onToggleMode}
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition ${pillClass}`}
        aria-label={mode === 'auto' ? 'Switch to scroll control' : 'Switch to autoplay'}
        title={mode === 'auto' ? 'Switch to Scroll Mode' : 'Switch to Autoplay Mode'}
      >
        <MousePointerClick className="h-3 w-3" />
        <span className="hidden md:inline">{mode === 'auto' ? 'Scroll Mode' : 'Autoplay'}</span>
      </button>

      {!isComplete && (
        <button
          type="button"
          onClick={onSkip}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#7047FF] px-3 py-1 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-white transition hover:bg-[#5D33F5]"
          aria-label="Skip introduction"
        >
          <span>Skip</span>
          <SkipForward className="h-3 w-3" />
        </button>
      )}

      {/* Subtle progress bar */}
      <div
        aria-hidden="true"
        className="hidden sm:block h-1 w-14 overflow-hidden rounded-full bg-current/15 ml-1"
      >
        <div
          className="h-full bg-[#7047FF] transition-[width] duration-100"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>
    </div>
  );
};

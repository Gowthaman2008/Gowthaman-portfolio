import React from 'react';

interface FilmGrainProps {
  className?: string;
}

export const FilmGrain: React.FC<FilmGrainProps> = ({ className = '' }) => {
  return (
    <>
      <div
        aria-hidden="true"
        className={`film-grain pointer-events-none absolute inset-0 z-30 opacity-[0.045] mix-blend-overlay ${className}`}
      />
      <div
        aria-hidden="true"
        className="vignette-overlay pointer-events-none absolute inset-0 z-30"
      />
    </>
  );
};

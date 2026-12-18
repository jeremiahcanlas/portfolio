import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

type MotionState = {
  isMotionPaused: boolean;
  toggleMotion: () => void;
};

const MotionContext = createContext<MotionState | null>(null);

// Holds the site-wide "Pause motion" choice. It's rendered in _app, above the
// pages, so the choice survives moving between / and /resume.
export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  // Same object between toggles, so consumers only re-render when it changes
  const motion = useMemo(
    () => ({
      isMotionPaused,
      toggleMotion: () => setIsMotionPaused((wasPaused) => !wasPaused),
    }),
    [isMotionPaused]
  );

  return <MotionContext value={motion}>{children}</MotionContext>;
};

export const useMotion = () => {
  const motion = useContext(MotionContext);
  if (!motion) {
    throw new Error('useMotion must be used inside <MotionProvider>');
  }
  return motion;
};

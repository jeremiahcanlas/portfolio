import { useEffect } from 'react';
import type { RefObject } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

type PauseOptions = {
  isPaused: boolean;
  // An animation that moves in equal steps (the rotator), found by the class of
  // the element it runs on. On pause it's rewound to the start of its current
  // step, so it never stops mid-slide.
  steppedClassName: string;
  stepCount: number;
};

// One-off entrance fades are left alone: pausing them would leave text hidden
const isEndless = (animation: Animation) =>
  animation.effect?.getTiming().iterations === Infinity;

// Matched by element rather than by keyframes name, because CSS Modules
// renames keyframes and TypeScript can't read the new name
const runsOn = (animation: Animation, className: string) => {
  const target =
    animation.effect instanceof KeyframeEffect ? animation.effect.target : null;
  return target?.classList.contains(className) ?? false;
};

// The step length comes from the animation itself (its duration, set in CSS),
// so the timing lives in one place
const rewindToStepStart = (animation: Animation, stepCount: number) => {
  const duration = animation.effect?.getTiming().duration;
  if (typeof animation.currentTime !== 'number') return;
  if (typeof duration !== 'number') return;
  const stepMs = duration / stepCount;
  animation.currentTime -= animation.currentTime % stepMs;
};

// Makes every endless animation inside `ref` match `isPaused`. The state is the
// source of truth and gets applied to the page, not the other way round, so it
// runs again whenever the browser may have created fresh, running animations:
// on mount (coming back from /resume) and when reduced motion is turned off.
export const usePausableAnimations = (
  ref: RefObject<HTMLElement | null>,
  { isPaused, steppedClassName, stepCount }: PauseOptions
) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Reduced motion removes the animations, so there is nothing to pause
    if (prefersReducedMotion) return;

    const animations = ref.current?.getAnimations({ subtree: true }) ?? [];
    animations.filter(isEndless).forEach((animation) => {
      if (!isPaused) {
        animation.play();
        return;
      }
      animation.pause();
      if (runsOn(animation, steppedClassName)) {
        rewindToStepStart(animation, stepCount);
      }
    });
  }, [ref, isPaused, prefersReducedMotion, steppedClassName, stepCount]);
};

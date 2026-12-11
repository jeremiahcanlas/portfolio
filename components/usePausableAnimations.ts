import { useEffect } from 'react';
import type { RefObject } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

type PauseOptions = {
  isPaused: boolean;
  // A CSS animation that moves in fixed steps (the rotator). On pause it's
  // rewound to the start of its current step, so it never stops mid-slide.
  steppedAnimation: string;
  stepMs: number;
};

// One-off entrance fades are left alone: pausing them would leave text hidden
const isEndless = (animation: Animation) =>
  animation.effect?.getTiming().iterations === Infinity;

const isNamed = (animation: Animation, name: string) =>
  animation instanceof CSSAnimation && animation.animationName === name;

const rewindToStepStart = (animation: Animation, stepMs: number) => {
  if (typeof animation.currentTime !== 'number') return;
  animation.currentTime -= animation.currentTime % stepMs;
};

// Makes every endless animation inside `ref` match `isPaused`. The state is the
// source of truth and gets applied to the page, not the other way round, so it
// runs again whenever the browser may have created fresh, running animations:
// on mount (coming back from /resume) and when reduced motion is turned off.
export const usePausableAnimations = (
  ref: RefObject<HTMLElement | null>,
  { isPaused, steppedAnimation, stepMs }: PauseOptions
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
      if (isNamed(animation, steppedAnimation)) {
        rewindToStepStart(animation, stepMs);
      }
    });
  }, [ref, isPaused, prefersReducedMotion, steppedAnimation, stepMs]);
};

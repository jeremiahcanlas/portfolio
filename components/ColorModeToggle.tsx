import { IconButton, Icon, useColorMode } from '@chakra-ui/react';
import type { MouseEvent } from 'react';
import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { FiMoon, FiSun } from 'react-icons/fi';
import { getSavedColorMode, saveColorMode } from '../utils/colorMode';

const REVEAL_DURATION_MS = 600;
const REVEAL_EASING = 'cubic-bezier(0.65, 0, 0.35, 1)';

// Both icons are rendered and swapped with CSS, so server and client markup
// match whatever the saved or system color mode is.
const ColorModeToggle = () => {
  const { colorMode, setColorMode } = useColorMode();

  // Follow OS changes live until the visitor picks a mode themselves.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!getSavedColorMode()) setColorMode(e.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [setColorMode]);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = colorMode === 'dark' ? 'light' : 'dark';
    const apply = () => {
      // Render synchronously so the view transition captures the new theme.
      flushSync(() => setColorMode(next));
      saveColorMode(next);
    };

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!('startViewTransition' in document) || reducedMotion) {
      apply();
      return;
    }

    // Reveal the new theme in a circle growing from the button until it
    // covers the farthest corner of the viewport.
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: REVEAL_DURATION_MS,
            easing: REVEAL_EASING,
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // The transition was skipped; the theme has still been applied.
      });
  };

  return (
    <IconButton
      aria-label="Toggle dark mode"
      onClick={toggle}
      variant="ghost"
      position="fixed"
      top="1em"
      right="1em"
      zIndex="banner"
      icon={
        <>
          <Icon as={FiMoon} boxSize="1.2em" _dark={{ display: 'none' }} />
          <Icon
            as={FiSun}
            boxSize="1.2em"
            display="none"
            _dark={{ display: 'block' }}
          />
        </>
      }
    />
  );
};

export default ColorModeToggle;

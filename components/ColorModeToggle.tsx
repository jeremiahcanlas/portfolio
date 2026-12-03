import { IconButton, Icon, useColorMode } from '@chakra-ui/react';
import { useEffect } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import { getSavedColorMode, saveColorMode } from '../utils/colorMode';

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

  const toggle = () => {
    const next = colorMode === 'dark' ? 'light' : 'dark';
    setColorMode(next);
    saveColorMode(next);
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

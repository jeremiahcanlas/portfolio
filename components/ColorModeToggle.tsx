import { IconButton, Icon, useColorMode } from '@chakra-ui/react';
import { FiMoon, FiSun } from 'react-icons/fi';

// Both icons are rendered and swapped with CSS, so server and client markup
// match whatever the saved or system color mode is.
const ColorModeToggle = () => {
  const { toggleColorMode } = useColorMode();

  return (
    <IconButton
      aria-label="Toggle dark mode"
      onClick={toggleColorMode}
      variant="ghost"
      position="fixed"
      top="1em"
      right="1em"
      zIndex={110}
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

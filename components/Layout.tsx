import { Box, Container } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import ColorModeToggle from './ColorModeToggle';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Container style={{ maxWidth: '100%', height: '100%' }}>
      <ColorModeToggle />
      <Box
        pos={'sticky'}
        top={0}
        p="0.8em"
        zIndex="sticky"
        bgImage="linear-gradient(to top, transparent, {colors.canvas} 40%)"
      />
      {children}
      <Box
        pos={'sticky'}
        bottom={0}
        p="0.8em"
        zIndex="sticky"
        bgImage="linear-gradient(to bottom, transparent, {colors.canvas} 40%)"
      />
    </Container>
  );
};

export default Layout;

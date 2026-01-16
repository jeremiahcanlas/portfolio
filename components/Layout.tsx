import { Box, Container } from '@chakra-ui/react';

const Layout = ({ children }: any) => {
  return (
    <Container
      className="scroll-top"
      style={{ maxWidth: '100%', height: '100%', padding: 'none' }}
    >
      <Box
        pos={'sticky'}
        top={0}
        p="0.8em"
        zIndex={100}
        bgGradient={
          'linear-gradient(to-t,rgba(246,246,246,0),rgba(246,246,246,1) 40%)'
        }
      />
      {children}
      <Box
        pos={'sticky'}
        bottom={0}
        p="0.8em"
        zIndex={100}
        bgGradient={
          'linear-gradient(to-b,rgba(246,246,246,0),rgba(246,246,246,1) 40%)'
        }
      />
    </Container>
  );
};

export default Layout;

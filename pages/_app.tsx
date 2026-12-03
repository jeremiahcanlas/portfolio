import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { LazyMotion, domAnimation } from 'framer-motion';
import Layout from '../components/Layout';

const theme = extendTheme({
  styles: {
    global: {
      body: {
        bg: '#f6f6f6',
      },
    },
  },
  sizes: {
    content: '1000px',
  },
  components: {
    Button: {
      baseStyle: {
        transitionProperty: 'transform, box-shadow, background-color, color',
        transitionDuration: '0.2s',
        transitionTimingFunction: 'ease-out',
        _hover: {
          transform: 'translateY(-2px)',
          boxShadow: 'md',
          _disabled: { transform: 'none', boxShadow: 'none' },
        },
        _active: {
          transform: 'translateY(0)',
          boxShadow: 'sm',
        },
        '@media (prefers-reduced-motion: reduce)': {
          _hover: { transform: 'none' },
        },
      },
      variants: {
        outline: {
          _hover: { bg: 'white' },
        },
      },
    },
  },
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider theme={theme}>
      <LazyMotion features={domAnimation}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </LazyMotion>
    </ChakraProvider>
  );
}

export default MyApp;

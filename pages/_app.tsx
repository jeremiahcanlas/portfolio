import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { LazyMotion, domAnimation } from 'framer-motion';
import { Geist } from 'next/font/google';
import Layout from '../components/Layout';

const geist = Geist({ subsets: ['latin'] });

const theme = extendTheme({
  fonts: {
    heading: geist.style.fontFamily,
    body: geist.style.fontFamily,
  },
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
  shadows: {
    // Focus ring: solid brand blue with a gap, so it clears 3:1 contrast
    outline: '0 0 0 2px #f6f6f6, 0 0 0 4px #2472fc',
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

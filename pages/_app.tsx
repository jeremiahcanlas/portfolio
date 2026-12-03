import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import { ChakraProvider, extendTheme } from '@chakra-ui/react';
import { LazyMotion, domAnimation } from 'framer-motion';
import { Geist } from 'next/font/google';
import Layout from '../components/Layout';
import { canvas } from '../styles/colors';
import { colorModeManager } from '../utils/colorMode';

const geist = Geist({ subsets: ['latin'] });

const theme = extendTheme({
  fonts: {
    heading: geist.style.fontFamily,
    body: geist.style.fontFamily,
  },
  config: {
    initialColorMode: 'system',
    useSystemColorMode: false,
  },
  semanticTokens: {
    colors: {
      canvas: { default: canvas.light, _dark: canvas.dark },
      surface: { default: 'white', _dark: 'whiteAlpha.100' },
      fg: { default: 'gray.800', _dark: 'whiteAlpha.900' },
      fgStrong: { default: 'blackAlpha.800', _dark: 'whiteAlpha.900' },
      borderStrong: { default: 'blackAlpha.700', _dark: 'whiteAlpha.700' },
      badgeBg: { default: 'gray.200', _dark: 'whiteAlpha.200' },
      badgeFg: { default: 'gray.700', _dark: 'gray.100' },
      // Brand gradient: lighter stops in dark mode keep it above 3:1
      brandPurple: { default: '#8711c1', _dark: '#b26ef0' },
      brandBlue: { default: '#2472fc', _dark: '#6ea2ff' },
    },
  },
  styles: {
    global: {
      body: {
        bg: 'canvas',
        color: 'fg',
      },
    },
  },
  sizes: {
    content: '1000px',
  },
  shadows: {
    // Focus ring: solid brand blue with a gap, so it clears 3:1 contrast
    outline:
      '0 0 0 2px var(--chakra-colors-canvas), 0 0 0 4px var(--chakra-colors-brandBlue)',
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: '2px',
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
          _hover: { bg: 'surface' },
        },
      },
    },
  },
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider theme={theme} colorModeManager={colorModeManager}>
      <LazyMotion features={domAnimation}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </LazyMotion>
    </ChakraProvider>
  );
}

export default MyApp;

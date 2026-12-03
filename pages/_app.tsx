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

import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import { ChakraProvider } from '@chakra-ui/react';
import { LazyMotion, domAnimation } from 'framer-motion';
import Layout from '../components/Layout';
import { system } from '../styles/theme';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      <LazyMotion features={domAnimation}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </LazyMotion>
    </ChakraProvider>
  );
}

export default MyApp;

import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import { Geist } from 'next/font/google';
import Layout from '../components/Layout';
import { MotionProvider } from '../components/MotionContext';

const geist = Geist({ subsets: ['latin'] });

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={geist.className}>
      <MotionProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </MotionProvider>
    </div>
  );
}

export default MyApp;

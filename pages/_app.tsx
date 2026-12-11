import '../styles/globals.scss';
import type { AppProps } from 'next/app';
import { Geist } from 'next/font/google';
import Layout from '../components/Layout';

const geist = Geist({ subsets: ['latin'] });

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={geist.className}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}

export default MyApp;

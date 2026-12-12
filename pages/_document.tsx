import { Html, Head, Main, NextScript } from 'next/document';
import site from '../data/site.json';

export default function Document() {
  return (
    <Html lang={site.language}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

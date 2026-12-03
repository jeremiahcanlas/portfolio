import { Html, Head, Main, NextScript } from 'next/document';
import { colorModeScript } from '../utils/colorMode';

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        {/* Sets the color mode class before paint, so dark mode never flashes light */}
        <script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

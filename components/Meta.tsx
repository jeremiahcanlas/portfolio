import Head from 'next/head';
import { canvas } from '../styles/colors';

const SITE_URL = 'https://jeremiahcanlas.com';

interface MetaProps {
  title?: string;
  description?: string;
  path?: string;
}

const Meta = ({
  title = 'Jeremiah Canlas',
  description = 'Jeremiah Canlas is a software developer who builds web and mobile apps with React, Next.js and TypeScript.',
  path = '/',
}: MetaProps) => {
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/assets/og-image.png`;

  return (
    <Head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="noindex, nofollow" />
      <meta name="googlebot" content="noindex, nofollow" />
      <meta name="description" content={description} />
      <meta
        name="theme-color"
        media="(prefers-color-scheme: light)"
        content={canvas.light}
      />
      <meta
        name="theme-color"
        media="(prefers-color-scheme: dark)"
        content={canvas.dark}
      />

      <link rel="icon" href="/assets/icon.ico" sizes="any" />
      <link
        rel="icon"
        href="/assets/favicon-32.png"
        type="image/png"
        sizes="32x32"
      />
      <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Jeremiah Canlas" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Jeremiah Canlas, Software Developer"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <title>{title}</title>
    </Head>
  );
};

export default Meta;

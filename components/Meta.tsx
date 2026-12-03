import Head from 'next/head';
import resume from '../data/resume.json';
import site from '../data/site.json';
import { canvas } from '../styles/colors';

interface MetaProps {
  title?: string;
  description?: string;
  path?: string;
}

const Meta = ({
  title = resume.name,
  description = site.description,
  path = '/',
}: MetaProps) => {
  const url = `${site.url}${path}`;
  const image = `${site.url}/assets/og-image.png`;

  return (
    <Head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="noindex, nofollow" />
      <meta name="googlebot" content="noindex, nofollow" />
      <meta name="description" content={description} />
      <meta
        key="theme-color-light"
        name="theme-color"
        media="(prefers-color-scheme: light)"
        content={canvas.light}
      />
      <meta
        key="theme-color-dark"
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
      <meta property="og:site_name" content={resume.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content={`${resume.name}, ${resume.title}`}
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

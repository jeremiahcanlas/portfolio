import Head from 'next/head';
import resume from '../data/resume.json';
import site from '../data/site.json';
import tokens from '../styles/tokens.json';
import { ROUTES } from '../utils/routes';

interface MetaProps {
  title?: string;
  description?: string;
  path?: string;
}

const Meta = ({
  title = resume.name,
  description = site.description,
  path = ROUTES.home,
}: MetaProps) => {
  const url = `${site.url}${path}`;
  const image = `${site.url}/assets/og-image.png`;

  return (
    <Head>
      {/* next/head already adds <meta charSet>. This replaces its default
          viewport, which leaves out initial-scale. */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      {/* Applies to every crawler, Googlebot included */}
      <meta name="robots" content="noindex, nofollow" />
      <meta name="description" content={description} />
      <meta name="theme-color" content={tokens.backgroundColor} />
      <meta name="color-scheme" content="dark" />

      {/* Browsers that support SVG favicons use the last matching link,
          the rest fall back to the PNG */}
      <link
        rel="icon"
        href="/assets/favicon-32.png"
        type="image/png"
        sizes="32x32"
      />
      <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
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
      {/* X reads the title, description and image from the og: tags above;
          only the card size has no Open Graph equivalent */}
      <meta name="twitter:card" content="summary_large_image" />

      <title>{title}</title>
    </Head>
  );
};

export default Meta;

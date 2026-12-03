import Head from 'next/head';

interface MetaProps {
  title?: string;
  keywords?: string;
  description?: string;
}

const Meta = ({
  title = 'Jeremiah Canlas',
  keywords = 'jeremiah canlas, portfolio, frontend developer, developer, software developer, code, best front end developers, best software developer in canada',
  description = 'Hello!, My name is Jeremiah and I am a software developer.',
}: MetaProps) => (
  <Head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="googlebot" content="noindex, nofollow" />
    <meta name="description" content={description} />
    <meta name="keywords" content={keywords} />
    <meta name="theme-color" content="#f6f6f6" />
    <link rel="icon" href="/assets/icon.ico" sizes="any" />
    <link
      rel="icon"
      href="/assets/favicon-32.png"
      type="image/png"
      sizes="32x32"
    />
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />

    <title>{title}</title>
  </Head>
);

export default Meta;

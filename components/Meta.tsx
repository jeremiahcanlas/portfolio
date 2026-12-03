import Head from 'next/head';

interface MetaProps {
  title?: string;
  description?: string;
}

const Meta = ({
  title = 'Jeremiah Canlas',
  description = 'Jeremiah Canlas is a software developer who builds web and mobile apps with React, Next.js and TypeScript.',
}: MetaProps) => (
  <Head>
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="googlebot" content="noindex, nofollow" />
    <meta name="description" content={description} />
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

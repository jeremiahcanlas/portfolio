import tokens from './styles/tokens.json' with { type: 'json' };

// styles/tokens.json holds the values both the styles and the components need.
// Components import the JSON directly; this hands the same values to every
// Sass file as $token-* variables. (Turbopack doesn't support CSS Modules'
// :export, so Sass can't pass values to TypeScript the other way round.)
const sassTokens = `
  $token-background-color: ${tokens.backgroundColor};
  $token-container-max-width: ${tokens.containerMaxWidth}px;
  $token-gutter: ${tokens.gutter}px;
  $token-card-min-width: ${tokens.cardMinWidth}px;
  $token-card-gap: ${tokens.cardGap}px;
`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    additionalData: sassTokens,
  },
  images: {
    // AVIF is about 20% smaller than WebP. Browsers without it get WebP.
    // Encoding is slower on the first request, then served from cache.
    formats: ['image/avif', 'image/webp'],
  },
  // Inlined into the code at build time, so the footer's copyright year is the
  // same in the static HTML and in the browser. Typed in env.d.ts.
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
};

export default nextConfig;

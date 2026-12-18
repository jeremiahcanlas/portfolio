import hero from './data/hero.json' with { type: 'json' };
import tokens from './styles/tokens.json' with { type: 'json' };

// Values Sass needs from JSON files. They're added to the top of every Sass
// file Next compiles (not to the partials those files @use).
// - $token-*: styles/tokens.json holds the values both the styles and the
//   components need. Components import the JSON directly. (Turbopack doesn't
//   support CSS Modules' :export, so Sass can't pass values to TypeScript the
//   other way round.)
// - $hero-rotator-line-count: Rotator.module.scss writes the rotator's
//   keyframes for however many lines data/hero.json has.
const sassVariables = `
  $token-background-color: ${tokens.backgroundColor};
  $token-container-max-width: ${tokens.containerMaxWidth}px;
  $token-gutter: ${tokens.gutter}px;
  $token-card-min-width: ${tokens.cardMinWidth}px;
  $token-card-gap: ${tokens.cardGap}px;
  $hero-rotator-line-count: ${hero.rotator.length};
`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    additionalData: sassVariables,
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

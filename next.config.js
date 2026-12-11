/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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

module.exports = nextConfig;

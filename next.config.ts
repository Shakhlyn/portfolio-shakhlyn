import type { NextConfig } from 'next';

/**
 * A static export (docs/2-architecture.md §2, AD-01): `next build` prerenders
 * every route to HTML in `out/`, and nothing runs on a server in production.
 * Anything that would need one — Server Actions, middleware, ISR, the image
 * optimiser — fails the build here instead of failing in production.
 */
const nextConfig: NextConfig = {
  output: 'export',
  /*
   * The optimiser is a server. Images are already sized and encoded by
   * `yarn images` (scripts/optimize-images.mjs) and carry their own `srcset`.
   */
  images: { unoptimized: true },
  /*
   * `/projects/x`, not `/projects/x/`: the export writes `projects/x.html`, and
   * every canonical and sitemap URL keeps the form it had under the SPA.
   */
  trailingSlash: false,
};

export default nextConfig;

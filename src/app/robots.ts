import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/constants/site';

/** Written to `out/robots.txt` at build time. */
export const dynamic = 'force-static';

/**
 * Everything is crawlable; pages that should not be indexed say so in their
 * own `<meta name="robots">`. Lighthouse audits this file's validity directly.
 */
const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: absoluteUrl('/sitemap.xml'),
});

export default robots;

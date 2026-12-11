import type { Metadata } from 'next';

import { SITE_NAME, SITE_TITLE } from '@/constants/site';
import type { RouteMetadataType } from '@/types/metadata.types';

/**
 * Route metadata, prerendered into each page's <head> through Next's
 * Metadata API (docs/2-architecture.md §8). Pure: no React, no DOM.
 *
 * This replaces the client-side apply/reset utility the SPA needed. Every
 * route is its own HTML file now, so there is nothing to reset on navigation —
 * a route that sets no `robots` cannot inherit one from the page before it.
 */

/** Home passes SITE_NAME and gets SITE_TITLE, not the name twice. */
export const buildTitle = (title: string): string =>
  title === SITE_NAME ? SITE_TITLE : `${title} — ${SITE_NAME}`;

export const buildMetadata = ({
  title,
  description,
  path,
  noindex,
}: RouteMetadataType): Metadata => {
  const fullTitle = buildTitle(title);

  if (noindex) {
    /*
     * `nofollow` matters on the 404 specifically: its recovery links point at
     * real routes, and a crawler that treats a soft-404 as a hub is how a
     * "Page Not Found" title ends up ranking. No canonical: naming a preferred
     * URL for a page that asks not to be indexed sends two opposite signals.
     */
    return {
      title: { absolute: fullTitle },
      description,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: { absolute: fullTitle },
    description,
    // Resolved against `metadataBase` in the root layout, so it is absolute.
    alternates: { canonical: path },
  };
};

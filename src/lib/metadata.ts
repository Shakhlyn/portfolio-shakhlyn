import type { Metadata } from 'next';

import {
  absoluteUrl,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TITLE,
  TWITTER_HANDLE,
} from '@/constants/site';
import { RSS_PATH } from '@/constants/writing';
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

/**
 * The parts of the Open Graph and Twitter cards every route shares.
 *
 * **Spread into every route's cards, never left to inheritance.** Next merges
 * metadata shallowly: a route that sets `openGraph` at all replaces the
 * layout's whole `openGraph` object, image and site name included. A case
 * study that set only its title would unfurl with no picture.
 */
const SHARED_OPEN_GRAPH = {
  siteName: SITE_NAME,
  locale: SITE_LOCALE,
  images: [
    {
      url: OG_IMAGE_PATH,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: OG_IMAGE_ALT,
    },
  ],
} satisfies Metadata['openGraph'];

/**
 * Advertises the feed on every page, so a reader's "subscribe" finds it from
 * any URL. Part of `alternates`, which a route's canonical also lives in —
 * and shallow merging means every route must restate it.
 */
const FEED_ALTERNATE = {
  types: { 'application/rss+xml': [{ url: RSS_PATH, title: `Writing — ${SITE_NAME}` }] },
} satisfies Metadata['alternates'];

const SHARED_TWITTER = {
  // `summary` crops the 1200x630 asset into a square thumbnail.
  card: 'summary_large_image',
  site: TWITTER_HANDLE,
  creator: TWITTER_HANDLE,
  images: [OG_IMAGE_PATH],
} satisfies Metadata['twitter'];

/** What makes a page's card an article rather than a website (blog posts). */
interface ArticleMetadataType {
  publishedTime: string;
  modifiedTime?: string;
  tags: string[];
  /** The article's own card, replacing the site-wide image. */
  image: { url: string; width: number; height: number; alt: string };
}

export const buildMetadata = (
  { title, description, path, noindex }: RouteMetadataType,
  article?: ArticleMetadataType,
): Metadata => {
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

  // Through the same helper the sitemap uses, so the two agree by
  // construction. (Next prints the root without its trailing slash; for the
  // root the two forms are the same resource.)
  const url = absoluteUrl(path);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { ...FEED_ALTERNATE, canonical: url },
    openGraph: article
      ? {
          ...SHARED_OPEN_GRAPH,
          images: [article.image],
          type: 'article',
          title: fullTitle,
          description,
          url,
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          tags: article.tags,
          authors: [SITE_NAME],
        }
      : { ...SHARED_OPEN_GRAPH, type: 'website', title: fullTitle, description, url },
    twitter: {
      ...SHARED_TWITTER,
      ...(article ? { images: [article.image.url] } : {}),
      title: fullTitle,
      description,
    },
  };
};

/**
 * The root layout's defaults: what any route that sets nothing of its own
 * falls back to. Same shared card parts, home page's copy.
 */
export const SITE_DEFAULT_METADATA: Metadata = {
  alternates: FEED_ALTERNATE,
  authors: [{ name: SITE_NAME }],
  icons: { icon: '/favicon.svg' },
  openGraph: { ...SHARED_OPEN_GRAPH, type: 'website', title: SITE_TITLE },
  twitter: { ...SHARED_TWITTER, title: SITE_TITLE },
};

/**
 * Blog constants (docs/tickets/E14-tickets.md). SCREAMING_SNAKE_CASE per
 * AGENTS.md §3.
 */

/** Posts live here, one `<slug>.md` per post, relative to the repo root. */
export const WRITING_CONTENT_DIR = 'content/writing';

/** Static files a post references by root path, e.g. `/writing/<slug>/x.png`. */
export const PUBLIC_DIR = 'public';

/** Over 90 characters a title wraps in a search result and gets cut. */
export const POST_TITLE_MAX = 90;

/** The meta description and the index row's one-liner; longer is truncated. */
export const POST_SUMMARY_MAX = 160;

/** DEV accepts at most four tags, and cross-posting must not drop any. */
export const POST_TAGS_MAX = 4;

/** Lowercase words joined by hyphens, the same rule as project slugs. */
export const POST_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Lowercase letters, digits, and hyphens; the export strips hyphens for DEV. */
export const POST_TAG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A plain calendar date. Time zones never enter a publish date. */
export const POST_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Reading speed for the "n min read" line; a common figure for technical prose. */
export const WORDS_PER_MINUTE = 220;

/**
 * `true` in a preview build shows drafts (E14 decision 6). Production builds
 * leave it unset. A drafts-on build is never indexable either way.
 */
export const SHOW_DRAFTS_ENV = 'SHOW_DRAFTS';

/**
 * The one param `/writing/[slug]` builds when there are no posts, rendering
 * the 404 (E14 decision 7). An underscore can never be a post slug.
 */
export const NO_POSTS_SLUG = '_';

/** Each post's generated preview card, at the ratio unfurlers crop to. */
export const POST_OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** Where a post's card is exported: a real `.png`, see the route's comment. */
export const postOgImagePath = (slug: string): string => `/writing/${slug}/og.png`;

/** The blog's RSS 2.0 feed, advertised in every page's <head>. */
export const RSS_PATH = '/rss.xml';

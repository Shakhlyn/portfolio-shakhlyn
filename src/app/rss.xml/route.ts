import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/constants/site';
import { RSS_PATH } from '@/constants/writing';
import { WRITING_COPY } from '@/data/writing';
import { getPublishedPosts } from '@/services/writing.service';

/** Written to `out/rss.xml` at build time; there is no server to answer it later. */
export const dynamic = 'force-static';

/** XML has five characters that cannot appear raw in text or attributes. */
const escapeXml = (value: string): string =>
  value.replace(/[<>&'"]/g, (character) => `&#${character.charCodeAt(0)};`);

/** RSS 2.0 wants RFC 822 dates; a post's calendar date is midnight UTC. */
const toRfc822 = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toUTCString();

/**
 * The blog's RSS 2.0 feed (E14-T06): published posts only, newest first.
 * Drafts never appear, even in a preview build that renders them.
 *
 * Besides feed readers, this is what DEV's and Hashnode's "import from RSS"
 * settings read, should the author turn them on — each item links to the post
 * on this domain, which those imports keep as the canonical
 * (docs/6-writing-guide.md).
 */
export const GET = (): Response => {
  const posts = getPublishedPosts();
  const feedUrl = absoluteUrl(RSS_PATH);

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/writing/${post.slug}`);
      const categories = post.tags
        .map((tag) => `<category>${escapeXml(tag)}</category>`)
        .join('');

      return `<item><title>${escapeXml(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${toRfc822(post.date)}</pubDate><description>${escapeXml(post.summary)}</description>${categories}</item>`;
    })
    .join('');

  const lastBuildDate = posts[0]
    ? `<lastBuildDate>${toRfc822(posts[0].date)}</lastBuildDate>`
    : '';

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(`${WRITING_COPY.heading} — ${SITE_NAME}`)}</title><link>${absoluteUrl('/writing')}</link><description>${escapeXml(SITE_DESCRIPTION)}</description><language>en</language><atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>${lastBuildDate}${items}</channel></rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};

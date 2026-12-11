import { ImageResponse } from 'next/og';

import { SITE_NAME, SITE_URL } from '@/constants/site';
import { NO_POSTS_SLUG, POST_OG_IMAGE_SIZE } from '@/constants/writing';
import { getVisiblePosts } from '@/services/writing.service';

/**
 * Each post's preview card, drawn at build time into `out/writing/<slug>/og.png`
 * (E14-T05). A shared post unfurls with its own title instead of the site's
 * generic card; the post's metadata points `og:image` here.
 *
 * A static route handler rather than Next's `opengraph-image` file convention:
 * under `output: 'export'` that convention writes a file with no extension, and
 * a static host then serves it as `application/octet-stream`, which LinkedIn and
 * Slack refuse. A route named `og.png` exports as a real `.png`.
 *
 * Inline styles are the only styling `ImageResponse` understands — it renders
 * with Satori, not a browser, so Tailwind classes would be ignored. Colours are
 * the dark theme's tokens (src/styles/index.css), written out because CSS
 * variables do not exist here either.
 */
export const dynamic = 'force-static';

const COLOURS = {
  bg: '#0a0e1a',
  fg: '#e3e8f2',
  muted: '#a4aec4',
  accent: '#a78bfa',
};

/** Same list as the page; with no posts, the route's reserved 404 slug. */
export const generateStaticParams = (): { slug: string }[] => {
  const posts = getVisiblePosts();

  return posts.length > 0
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: NO_POSTS_SLUG }];
};

interface OgImageContext {
  params: Promise<{ slug: string }>;
}

export const GET = async (
  _request: Request,
  { params }: OgImageContext,
): Promise<ImageResponse> => {
  const { slug } = await params;
  const post = getVisiblePosts().find((candidate) => candidate.slug === slug);
  const host = new URL(SITE_URL).host;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: COLOURS.bg,
        borderLeft: `12px solid ${COLOURS.accent}`,
        color: COLOURS.fg,
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: COLOURS.accent }}>
        {SITE_NAME}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: post && post.title.length > 60 ? 56 : 68,
          fontWeight: 600,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
        }}
      >
        {post?.title ?? SITE_NAME}
      </div>
      <div style={{ display: 'flex', fontSize: 26, color: COLOURS.muted }}>
        {[host, ...(post?.tags ?? [])].join('  ·  ')}
      </div>
    </div>,
    POST_OG_IMAGE_SIZE,
  );
};

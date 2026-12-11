import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import rehypeShiki from '@shikijs/rehype';
import matter from 'gray-matter';
import { cache } from 'react';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

import {
  POST_SLUG_PATTERN,
  PUBLIC_DIR,
  SHOW_DRAFTS_ENV,
  WORDS_PER_MINUTE,
  WRITING_CONTENT_DIR,
} from '@/constants/writing';
import { rehypeImageSize } from '@/lib/rehypeImageSize';
import { parsePostFrontmatter } from '@/lib/validatePost';
import type { WritingPostMetaType, WritingPostType } from '@/types/writing.types';

/**
 * The blog's content layer (docs/tickets/E14-tickets.md). Reads
 * `content/writing/*.md` from disk, so it runs only where there is a disk: in
 * server components and route files, at build time. Nothing here reaches the
 * browser — not the parser, not the highlighter.
 *
 * **Caching.** A production build reads the directory once per build worker:
 * the files cannot change mid-build, and every page asks (the nav counts posts
 * on all of them). Under `yarn dev` nothing is cached, so a saved edit shows on
 * the next request. A post's HTML is rendered once per page build — its
 * metadata and its body share the result through React's `cache`.
 */

const CONTENT_DIR = path.join(process.cwd(), WRITING_CONTENT_DIR);

interface PostSource {
  meta: WritingPostMetaType;
  body: string;
  file: string;
}

/** Drafts show while writing (`yarn dev`) and in preview builds, never in production. */
const showDrafts = (): boolean =>
  process.env.NODE_ENV === 'development' || process.env[SHOW_DRAFTS_ENV] === 'true';

const countWords = (markdown: string): number =>
  markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

/**
 * Every post file, validated. Files starting with `_` or `.` are skipped, so a
 * `.gitkeep` or a parked `_idea.md` never becomes a page.
 */
const readSourcesFromDisk = (): PostSource[] =>
  readdirSync(CONTENT_DIR)
    .filter((name) => name.endsWith('.md') && !/^[_.]/.test(name))
    .map((name) => {
      const file = path.join(WRITING_CONTENT_DIR, name);
      const slug = name.slice(0, -'.md'.length);

      if (!POST_SLUG_PATTERN.test(slug)) {
        throw new Error(
          `${file}: the filename becomes the URL and must be lowercase-kebab`,
        );
      }

      const { data, content } = matter(
        readFileSync(path.join(CONTENT_DIR, name), 'utf8'),
      );
      const frontmatter = parsePostFrontmatter(data, file);

      return {
        file,
        body: content,
        meta: {
          ...frontmatter,
          slug,
          readingMinutes: Math.max(1, Math.round(countWords(content) / WORDS_PER_MINUTE)),
        },
      };
    });

let cachedSources: PostSource[] | undefined;

const readSources = (): PostSource[] => {
  if (process.env.NODE_ENV === 'development') return readSourcesFromDisk();

  cachedSources ??= readSourcesFromDisk();
  return cachedSources;
};

const newestFirst = (a: WritingPostMetaType, b: WritingPostMetaType): number =>
  b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);

/** Posts this build renders: published ones, plus drafts where drafts show. */
export const getVisiblePosts = (): WritingPostMetaType[] =>
  readSources()
    .map(({ meta }) => meta)
    .filter((post) => !post.draft || showDrafts())
    .sort(newestFirst);

/**
 * Published posts only, whatever the build. Everything public-facing keys off
 * this — the sitemap, the feed, the nav's Blog item, and whether `/writing` is
 * indexable — so a preview build that shows drafts never advertises them.
 */
export const getPublishedPosts = (): WritingPostMetaType[] =>
  getVisiblePosts().filter((post) => !post.draft);

/**
 * Markdown → HTML, built once and reused for every post, so Shiki's
 * highlighter — the expensive part — is created once rather than per post.
 *
 * Raw HTML in the Markdown is dropped (`remark-rehype` without
 * `allowDangerousHtml`), so the output is safe to inject even from a careless
 * paste, and the post stays portable to DEV and Hashnode. The source file's
 * path rides on the vfile, so an image error names the post.
 */
const markdownProcessor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSlug)
  // Each heading becomes a link to itself, so a section can be shared.
  .use(rehypeAutolinkHeadings, { behavior: 'wrap' })
  .use(rehypeImageSize, { publicDir: path.join(process.cwd(), PUBLIC_DIR) })
  .use(rehypeShiki, {
    // Both themes in one render, as CSS variables; `.dark` picks one in
    // index.css (E14 decision 8).
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
    lazy: true,
    fallbackLanguage: 'text',
  })
  .use(rehypeStringify);

const renderMarkdown = async (markdown: string, file: string): Promise<string> =>
  String(await markdownProcessor.process({ value: markdown, path: file }));

/** A visible post with its body rendered, or `undefined` for any other slug. */
export const getPostBySlug = cache(
  async (slug: string): Promise<WritingPostType | undefined> => {
    const source = readSources().find(({ meta }) => meta.slug === slug);
    if (!source || (source.meta.draft && !showDrafts())) return undefined;

    return { ...source.meta, html: await renderMarkdown(source.body, source.file) };
  },
);

/**
 * A post's frontmatter after validation, plus what is derived from its file.
 * Everything the index, the feed, and the sitemap need — no body.
 */
export interface WritingPostMetaType {
  /** The filename without `.md`. Becomes `/writing/<slug>`. */
  slug: string;
  title: string;
  /** One sentence. The meta description, and the line under the title on the index. */
  summary: string;
  /** ISO calendar date, e.g. "2026-12-15". */
  date: string;
  /** ISO calendar date of the last meaningful edit, when there was one. */
  updated?: string;
  /** Up to four, lowercase. */
  tags: string[];
  /**
   * Drafts render in `yarn dev` and in `SHOW_DRAFTS=true` builds only, and are
   * never indexable (docs/tickets/E14-tickets.md decision 6).
   */
  draft: boolean;
  /** Root path to an image under `public/`, e.g. `/writing/<slug>/cover.png`. */
  cover?: string;
  readingMinutes: number;
}

/** A post ready to render: its metadata and its body as HTML. */
export interface WritingPostType extends WritingPostMetaType {
  /** Rendered at build time from trusted Markdown with raw HTML dropped. */
  html: string;
}

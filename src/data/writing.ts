/**
 * Copy for the blog's pages. The posts themselves are Markdown files in
 * `content/writing/` (docs/tickets/E14-tickets.md); this is only the chrome
 * around them, kept out of the components per AGENTS.md §3.
 */
export const WRITING_COPY = {
  heading: 'Writing',
  /** One honest sentence; no "coming soon" (docs/3-style-preference.md §6.9). */
  empty: 'Nothing published here yet.',
  emptyLink: 'See the projects instead',
  draftLabel: 'Draft',
  back: 'All writing',
  readingTime: (minutes: number): string => `${minutes} min read`,
} as const;

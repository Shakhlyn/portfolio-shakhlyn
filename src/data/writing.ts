/**
 * Copy for the blog's pages. The posts themselves are Markdown files in
 * `content/writing/` (docs/tickets/E14-tickets.md); this is only the chrome
 * around them, kept out of the components per AGENTS.md §3.
 */
export const WRITING_COPY = {
  heading: 'Writing',
  /**
   * The empty state (docs/3-style-preference.md §6.9): an honest "coming soon"
   * with no invented posts, titles, or dates behind it. The description reuses
   * the wording already approved for `/writing`'s meta description.
   */
  empty: {
    eyebrow: 'Coming soon',
    heading: 'The first posts are on the way',
    body: 'Technical notes on building and shipping web applications — what the work actually involved, written up afterwards.',
    feedLink: 'Follow by RSS',
    projectsLink: 'See the projects meanwhile',
  },
  draftLabel: 'Draft',
  back: 'All writing',
  readingTime: (minutes: number): string => `${minutes} min read`,
} as const;

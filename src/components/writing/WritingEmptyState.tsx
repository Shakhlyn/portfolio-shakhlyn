import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { FOCUS_RING, TEXT_LINK } from '@/constants/styles';
import { RSS_PATH } from '@/constants/writing';
import { PROJECTS_ANCHOR } from '@/data/navigation';
import { WRITING_COPY } from '@/data/writing';
import { cn } from '@/lib/cn';

/** Widths of the placeholder title bars, so the three rows do not read as identical. */
const GHOST_ROWS = [
  { key: 'first', title: 'w-3/4', opacity: 'opacity-100' },
  { key: 'second', title: 'w-1/2', opacity: 'opacity-60' },
  { key: 'third', title: 'w-2/3', opacity: 'opacity-30' },
] as const;

/**
 * What `/writing` shows before the first post (docs/3-style-preference.md
 * §6.9): the shape of the index to come, and an honest note that it is coming.
 *
 * The rows are **shapes, not posts** — grey bars with no titles, dates, or
 * summaries, hidden from assistive technology, fading out down the list. They
 * show where posts will sit without claiming any exist. A fake post title
 * would be invented content (AGENTS.md §13); a placeholder silhouette is not.
 *
 * The RSS link is a plain anchor, not an `AppLink`: the feed is a file, and a
 * client-side route change to it would fetch it as a page. Following it now is
 * useful — readers subscribed to an empty feed get the first post when it lands.
 */
export const WritingEmptyState = (): ReactElement => (
  <div className="mt-8 border-t border-border">
    <ul aria-hidden="true" className="divide-y divide-border">
      {GHOST_ROWS.map((row) => (
        <li key={row.key} className={cn('space-y-3 py-6', row.opacity)}>
          <div className={cn('h-5 rounded-sm bg-surface-hover', row.title)} />
          <div className="h-3 w-32 rounded-sm bg-surface-hover" />
          <div className="space-y-2">
            <div className="h-3 w-full rounded-sm bg-surface-hover" />
            <div className="h-3 w-5/6 rounded-sm bg-surface-hover" />
          </div>
        </li>
      ))}
    </ul>

    <div className="mt-4 rounded-lg border border-dashed border-border-strong/50 px-6 py-10 text-center">
      <p className="text-body-sm font-medium text-accent md:text-body-sm-md">
        {WRITING_COPY.empty.eyebrow}
      </p>
      <h2 className="mt-2 text-h3 text-fg md:text-h3-md">{WRITING_COPY.empty.heading}</h2>
      <p className="mx-auto mt-3 max-w-md text-body text-fg-muted md:text-body-md">
        {WRITING_COPY.empty.body}
      </p>
      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-sm md:text-body-sm-md">
        <a href={RSS_PATH} className={cn(TEXT_LINK, FOCUS_RING)}>
          {WRITING_COPY.empty.feedLink}
        </a>
        <AppLink href={PROJECTS_ANCHOR} className={cn(TEXT_LINK, FOCUS_RING)}>
          {WRITING_COPY.empty.projectsLink}
        </AppLink>
      </p>
    </div>
  </div>
);

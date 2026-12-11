import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { FOCUS_RING } from '@/constants/styles';
import { WRITING_COPY } from '@/data/writing';
import { cn } from '@/lib/cn';
import { formatPostDate } from '@/lib/formatDate';
import type { WritingPostMetaType } from '@/types/writing.types';

interface WritingCardProps {
  post: WritingPostMetaType;
}

/**
 * One row of the `/writing` index (docs/3-style-preference.md §6.9): title,
 * date, one-line summary. A row, not a boxed card — the list's dividers do the
 * separating.
 *
 * The title is the row's only link. An `h2`, not the spec's `h3`: the page has
 * no section heading between its `h1` and the rows, and a skipped level is
 * what E15's heading audit rejects.
 */
export const WritingCard = ({ post }: WritingCardProps): ReactElement => (
  <article className="py-6">
    <h2 className="text-h3 text-fg md:text-h3-md">
      <AppLink
        href={`/writing/${post.slug}`}
        className={cn(
          'rounded-sm transition-colors duration-150 hover:text-accent',
          FOCUS_RING,
        )}
      >
        {post.title}
      </AppLink>
    </h2>

    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-code text-fg-subtle md:text-code-md">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{WRITING_COPY.readingTime(post.readingMinutes)}</span>
      {post.draft ? <Badge variant="neutral">{WRITING_COPY.draftLabel}</Badge> : null}
    </p>

    <p className="mt-2 text-body text-fg-muted md:text-body-md">{post.summary}</p>
  </article>
);

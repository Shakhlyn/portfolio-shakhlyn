import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { Badge } from '@/components/ui/Badge';
import { ChevronLeftIcon } from '@/components/ui/icons/ChevronLeftIcon';
import { FOCUS_RING } from '@/constants/styles';
import { WRITING_COPY } from '@/data/writing';
import { cn } from '@/lib/cn';
import { formatPostDate } from '@/lib/formatDate';
import type { WritingPostMetaType } from '@/types/writing.types';

interface WritingPostHeaderProps {
  post: WritingPostMetaType;
}

/**
 * Back link, `h1`, and the date line above a post
 * (docs/3-style-preference.md §6.9). The back link mirrors the case study's
 * "All projects": a reader from a shared link has no history to go back to.
 */
export const WritingPostHeader = ({ post }: WritingPostHeaderProps): ReactElement => (
  <header className="space-y-6">
    <AppLink
      href="/writing"
      className={cn(
        'inline-flex items-center gap-1 rounded-sm text-body-sm text-fg-muted transition-colors duration-150 hover:text-fg md:text-body-sm-md',
        FOCUS_RING,
      )}
    >
      <ChevronLeftIcon width={16} height={16} />
      {WRITING_COPY.back}
    </AppLink>

    <div className="space-y-3">
      <h1
        tabIndex={-1}
        className="text-h1 text-balance text-fg focus-visible:outline-none md:text-h1-md"
      >
        {post.title}
      </h1>

      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-code text-fg-subtle md:text-code-md">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>{WRITING_COPY.readingTime(post.readingMinutes)}</span>
        {post.draft ? <Badge variant="neutral">{WRITING_COPY.draftLabel}</Badge> : null}
      </p>

      {post.tags.length > 0 ? (
        <ul aria-label="Tags" className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  </header>
);

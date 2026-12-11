import type { ReactElement } from 'react';

import { Container } from '@/components/ui/Container';
import { WritingCard } from '@/components/writing/WritingCard';
import { WritingEmptyState } from '@/components/writing/WritingEmptyState';
import { WRITING_COPY } from '@/data/writing';
import type { WritingPostMetaType } from '@/types/writing.types';

interface WritingPageProps {
  /** Newest first. Empty is a real state, not an error. */
  posts: WritingPostMetaType[];
}

/**
 * The `/writing` index (docs/3-style-preference.md §6.9). A prose-width column
 * like the post pages it leads to, so the index and a post share one left
 * edge. Its `noindex` condition is the route file's.
 */
export const WritingPage = ({ posts }: WritingPageProps): ReactElement => (
  <Container as="section" className="py-16 md:py-20">
    <div className="mx-auto max-w-content">
      <h1
        tabIndex={-1}
        className="text-h1 text-fg focus-visible:outline-none md:text-h1-md"
      >
        {WRITING_COPY.heading}
      </h1>

      {posts.length > 0 ? (
        <ul className="mt-8 divide-y divide-border border-t border-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <WritingCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <WritingEmptyState />
      )}
    </div>
  </Container>
);

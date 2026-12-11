import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { WRITING_METADATA } from '@/data/metadata';
import { buildMetadata } from '@/lib/metadata';
import { getPublishedPosts, getVisiblePosts } from '@/services/writing.service';
import { WritingPage } from '@/views/WritingPage';

/*
 * `noindex` is a condition, not a constant (docs/2-architecture.md §8): the
 * index is indexable only once a real post exists. Evaluated at build time, so
 * it flips itself the day the first post is published.
 */
export const metadata: Metadata = buildMetadata({
  ...WRITING_METADATA,
  noindex: getPublishedPosts().length === 0,
});

const WritingRoute = (): ReactElement => <WritingPage posts={getVisiblePosts()} />;

export default WritingRoute;

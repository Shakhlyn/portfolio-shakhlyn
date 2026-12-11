import type { ReactElement } from 'react';

import { Container } from '@/components/ui/Container';
import { WritingPostHeader } from '@/components/writing/WritingPostHeader';
import type { WritingPostType } from '@/types/writing.types';

interface WritingPostPageProps {
  post: WritingPostType;
}

/**
 * A blog post (docs/3-style-preference.md §6.9): the 768px prose column, the
 * header, then the body.
 *
 * The body is HTML rendered at build time by `writing.service.ts` from the
 * author's own Markdown, with raw HTML stripped by the pipeline — which is what
 * makes injecting it safe. It is a server component, so a post ships no
 * JavaScript of its own.
 */
export const WritingPostPage = ({ post }: WritingPostPageProps): ReactElement => (
  <Container as="article" className="py-16 md:py-20">
    <div className="mx-auto max-w-content space-y-10">
      <WritingPostHeader post={post} />

      <div
        className="prose max-w-none prose-portfolio md:prose-lg"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </div>
  </Container>
);

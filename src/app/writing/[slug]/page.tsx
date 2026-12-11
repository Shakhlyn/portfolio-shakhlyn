import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactElement } from 'react';

import { NO_POSTS_SLUG, POST_OG_IMAGE_SIZE, postOgImagePath } from '@/constants/writing';
import { buildWritingPostMetadata } from '@/data/metadata';
import { buildMetadata } from '@/lib/metadata';
import { getPostBySlug, getVisiblePosts } from '@/services/writing.service';
import { WritingPostPage } from '@/views/WritingPostPage';

interface WritingPostRouteProps {
  params: Promise<{ slug: string }>;
}

/** Only the posts listed below exist; any other slug is the host's 404. */
export const dynamicParams = false;

/**
 * A static export refuses an empty list here, so with no posts the route
 * yields one reserved slug that renders the 404 (E14 decision 7). It cannot
 * collide with a post: post slugs are lowercase-kebab, and this is not.
 */
export const generateStaticParams = (): { slug: string }[] => {
  const posts = getVisiblePosts();

  return posts.length > 0
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: NO_POSTS_SLUG }];
};

export const generateMetadata = async ({
  params,
}: WritingPostRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return buildMetadata(buildWritingPostMetadata(post), {
    publishedTime: post.date,
    modifiedTime: post.updated,
    tags: post.tags,
    image: { url: postOgImagePath(post.slug), ...POST_OG_IMAGE_SIZE, alt: post.title },
  });
};

const WritingPostRoute = async ({
  params,
}: WritingPostRouteProps): Promise<ReactElement> => {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return <WritingPostPage post={post} />;
};

export default WritingPostRoute;

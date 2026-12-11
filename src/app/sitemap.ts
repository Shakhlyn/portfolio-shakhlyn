import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/constants/site';
import { RESUME_ROUTE } from '@/data/navigation';
import { PROJECTS } from '@/data/projects';
import { getPublishedPosts } from '@/services/writing.service';

/** Written to `out/sitemap.xml` at build time. */
export const dynamic = 'force-static';

/**
 * Generated from the data rather than hand-kept: the old file needed editing
 * every time a project was added, and nothing failed when it was not.
 *
 * Only projects with a case study are listed — the same set the cards link
 * to. The `placeholder-*` fixtures have none, so they stay out without a
 * special case.
 *
 * `/writing` and its posts join once a published post exists. Until then the
 * index is `noindex`, and advertising a page you have asked not to be indexed
 * is a contradiction a crawler reports. Drafts are never listed.
 */
const sitemap = (): MetadataRoute.Sitemap => {
  const posts = getPublishedPosts();

  const writing: MetadataRoute.Sitemap =
    posts.length > 0
      ? [
          { url: absoluteUrl('/writing'), lastModified: posts[0].date, priority: 0.6 },
          ...posts.map((post) => ({
            url: absoluteUrl(`/writing/${post.slug}`),
            lastModified: post.updated ?? post.date,
            priority: 0.6,
          })),
        ]
      : [];

  return [
    { url: absoluteUrl('/'), priority: 1 },
    { url: absoluteUrl(RESUME_ROUTE), priority: 0.8 },
    ...PROJECTS.filter((project) => project.caseStudySlug).map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      priority: 0.7,
    })),
    ...writing,
  ];
};

export default sitemap;

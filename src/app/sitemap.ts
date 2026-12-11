import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/constants/site';
import { RESUME_ROUTE } from '@/data/navigation';
import { PROJECTS } from '@/data/projects';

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
 * TODO(E14): `/writing` and its posts join this list once real posts exist.
 * They are `noindex` until then, and advertising a page you have asked not to
 * be indexed is a contradiction a crawler reports.
 */
const sitemap = (): MetadataRoute.Sitemap => [
  { url: absoluteUrl('/'), priority: 1 },
  { url: absoluteUrl(RESUME_ROUTE), priority: 0.8 },
  ...PROJECTS.filter((project) => project.caseStudySlug).map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    priority: 0.7,
  })),
];

export default sitemap;

import type { ReactElement } from 'react';
import { useParams } from 'react-router-dom';

import { ProjectBackLink } from '@/components/sections/ProjectBackLink';
import { ProjectCaseStudy } from '@/components/sections/ProjectCaseStudy';
import { ProjectHero } from '@/components/sections/ProjectHero';
import { ProjectLinks } from '@/components/sections/ProjectLinks';
import { ProjectNextSteps } from '@/components/sections/ProjectNextSteps';
import { Container } from '@/components/ui/Container';
import { buildProjectMetadata, NOT_FOUND_METADATA } from '@/data/metadata';
import { getProjectBySlug } from '@/data/projects';
import { useDocumentMetadata } from '@/hooks/useDocumentMetadata';
import { NotFoundPage } from '@/views/NotFoundPage';

/**
 * The case study route, `/projects/:slug` (docs/2-architecture.md §3, §8).
 *
 * **An unknown slug renders the 404 in place — it never throws.**
 * `throw new Response(null, { status: 404 })` would be caught by this route's
 * `errorElement` and render "something went wrong", which is the wrong answer
 * for a URL that is simply not a project and is what makes a mistyped link look
 * like a crash. The URL is left untouched rather than redirected, so it stays
 * shareable and diagnosable, and rendering inside `RootLayout` keeps the header,
 * footer, rail, and theme intact for free (`2-architecture.md` §11).
 *
 * Slug validation against stable project IDs is E15's deliverable; all this
 * route needs is a lookup that is total — every input produces a page.
 */
export const ProjectPage = (): ReactElement => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  // Above the early return — hooks cannot be conditional. The not-found branch
  // renders NotFoundPage, which sets the same metadata itself, so the two agree.
  useDocumentMetadata(project ? buildProjectMetadata(project) : NOT_FOUND_METADATA);

  if (!project) return <NotFoundPage />;

  return (
    <Container as="article" className="space-y-12 py-16 md:py-20">
      {/* Grouped so the back link sits close to the h1 instead of 48px away. */}
      <div className="space-y-6">
        <ProjectBackLink />
        <ProjectHero project={project} />
      </div>
      <ProjectCaseStudy project={project} />
      <ProjectLinks project={project} />
      <ProjectNextSteps project={project} />
    </Container>
  );
};

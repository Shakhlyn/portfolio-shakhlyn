import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactElement } from 'react';

import { buildProjectMetadata } from '@/data/metadata';
import { getProjectBySlug, PROJECTS } from '@/data/projects';
import { buildMetadata } from '@/lib/metadata';
import { assertValidProjectSlugs } from '@/lib/validateProjects';
import { ProjectPage } from '@/views/ProjectPage';

interface ProjectRouteProps {
  params: Promise<{ slug: string }>;
}

/** Only the slugs listed below exist; any other path is the host's 404. */
export const dynamicParams = false;

/**
 * Runs at build time, which makes this the slug gate E15 could not place:
 * a duplicate or malformed slug now fails `yarn build` instead of rendering a
 * case study that quietly 404s.
 *
 * Only projects with a `caseStudySlug` get a page; the rest live in their row.
 */
export const generateStaticParams = (): { slug: string }[] => {
  assertValidProjectSlugs(PROJECTS);

  return PROJECTS.filter((project) => project.caseStudySlug).map((project) => ({
    slug: project.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: ProjectRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return project ? buildMetadata(buildProjectMetadata(project)) : {};
};

const ProjectRoute = async ({ params }: ProjectRouteProps): Promise<ReactElement> => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectPage project={project} />;
};

export default ProjectRoute;

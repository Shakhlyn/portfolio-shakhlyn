import type { ReactElement } from 'react';

import { ProjectBackLink } from '@/components/sections/ProjectBackLink';
import { ProjectCaseStudy } from '@/components/sections/ProjectCaseStudy';
import { ProjectHero } from '@/components/sections/ProjectHero';
import { ProjectLinks } from '@/components/sections/ProjectLinks';
import { ProjectNextSteps } from '@/components/sections/ProjectNextSteps';
import { Container } from '@/components/ui/Container';
import { getCaseStudyDetail } from '@/data/caseStudyDetails';
import type { ProjectType } from '@/types/project.types';

interface ProjectPageProps {
  project: ProjectType;
}

/**
 * The case study route, `/projects/:slug` (docs/2-architecture.md §3, §8).
 *
 * Takes the project rather than looking it up: the route file resolves the
 * slug at build time, and a slug that is not a project is never built at all
 * (`dynamicParams = false`), so a host answers it with `404.html`.
 */
export const ProjectPage = ({ project }: ProjectPageProps): ReactElement => (
  <Container as="article" className="space-y-12 py-16 md:py-20">
    {/* Grouped so the back link sits close to the h1 instead of 48px away. */}
    <div className="space-y-6">
      <ProjectBackLink />
      <ProjectHero project={project} />
    </div>
    <ProjectCaseStudy project={project} detail={getCaseStudyDetail(project.slug)} />
    <ProjectLinks project={project} />
    <ProjectNextSteps project={project} />
  </Container>
);

import type { ReactElement } from 'react';

import { CaseStudyBlock } from '@/components/sections/CaseStudyBlock';
import { Button } from '@/components/ui/Button';
import type { ProjectType } from '@/types/project.types';

interface ProjectLinksProps {
  project: ProjectType;
}

/**
 * The case study's `Links` section (docs/3-style-preference.md §6.10).
 *
 * **Renders nothing — heading included — when the project has neither a
 * repository nor a live URL.** Most of this work is client software behind a
 * customer login, so a retained heading would resolve to an apology on most
 * project pages.
 *
 * `caseStudySlug` is deliberately absent: it is how the visitor arrived here.
 */
export const ProjectLinks = ({ project }: ProjectLinksProps): ReactElement | null => {
  if (!project.githubUrl && !project.liveUrl) return null;

  return (
    <CaseStudyBlock id="project-links" title="Links">
      <div className="flex flex-wrap items-center gap-3">
        {project.githubUrl ? (
          <Button href={project.githubUrl} external variant="secondary">
            GitHub
          </Button>
        ) : null}

        {project.liveUrl ? (
          <Button href={project.liveUrl} external variant="secondary">
            Live
          </Button>
        ) : null}
      </div>
    </CaseStudyBlock>
  );
};

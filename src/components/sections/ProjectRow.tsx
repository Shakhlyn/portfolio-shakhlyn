import type { ReactElement } from 'react';

import { Button } from '@/components/ui/Button';
import type { ProjectType } from '@/types/project.types';

interface ProjectRowProps {
  project: ProjectType;
}

/**
 * `Button`'s `lg` size (48px) below `md` for the 44px touch minimum, its `sm`
 * size (32px) from `md` up, where a row is read with a pointer.
 */
const ROW_BUTTON_CLASSES = 'md:h-8 md:px-3 md:text-body-sm';

/**
 * One project in the list. **Nothing is clamped or hidden**: the summary and
 * the outcome are both printed in full, because the outcome is the strongest
 * claim a project makes and a recruiter will not click through to find it.
 *
 * Summary in `fg-muted`, outcome in `fg` — the brighter line is the one that
 * answers "so what?". Tags are plain text, not badges: a row of chips per
 * project is noise when the reader wants the gist.
 *
 * Neither the row nor its title is a link. Every destination is a named button,
 * so nothing interactive nests and the visitor sees where each control goes.
 *
 * `h4`, because the group heading above it is an `h3`.
 */
export const ProjectRow = ({ project }: ProjectRowProps): ReactElement => {
  const hasLinks = Boolean(project.caseStudySlug ?? project.githubUrl ?? project.liveUrl);

  return (
    <article className="md:grid md:grid-cols-3 md:gap-8">
      <div className="md:col-span-2">
        <h4 className="text-h3 text-fg md:text-h3-md">{project.title}</h4>

        <p className="mt-2 text-body text-fg-muted md:text-body-md">{project.summary}</p>

        <p className="mt-3 text-body text-fg md:text-body-md">{project.outcome}</p>

        {project.tags.length > 0 ? (
          <p className="mt-3 text-body-sm text-fg-subtle md:text-body-sm-md">
            {project.tags.join(', ')}
          </p>
        ) : null}
      </div>

      {hasLinks ? (
        <div className="mt-5 flex flex-wrap content-start gap-2 md:mt-1 md:justify-end">
          {project.caseStudySlug ? (
            <Button
              href={`/projects/${project.slug}`}
              variant="secondary"
              size="lg"
              className={ROW_BUTTON_CLASSES}
            >
              Case study
            </Button>
          ) : null}

          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              external
              variant="secondary"
              size="lg"
              className={ROW_BUTTON_CLASSES}
            >
              GitHub
            </Button>
          ) : null}

          {project.liveUrl ? (
            <Button
              href={project.liveUrl}
              external
              variant="secondary"
              size="lg"
              className={ROW_BUTTON_CLASSES}
            >
              Live
            </Button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
};

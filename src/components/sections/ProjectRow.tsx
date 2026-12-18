import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { Button } from '@/components/ui/Button';
import { FOCUS_RING } from '@/constants/styles';
import { cn } from '@/lib/cn';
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
 * The title keeps heading colour at rest — accent on every title would turn the
 * list into a wall of links — and shows an accent underline on hover.
 */
const TITLE_LINK_CLASSES =
  'rounded-sm underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:decoration-accent';

/**
 * One project in the list. **Nothing is clamped or hidden**: the summary and
 * the outcome are both printed in full, because the outcome is the strongest
 * claim a project makes and a recruiter will not click through to find it.
 *
 * Summary in `fg-muted`, outcome in `fg` — the brighter line is the one that
 * answers "so what?". Tags are plain text, not badges: a row of chips per
 * project is noise when the reader wants the gist.
 *
 * **The title links to the case study**, because a title is what a reader
 * clicks. The row itself is not a link, so nothing interactive nests. The
 * named buttons stay as the visible affordance — touch screens have no hover
 * to reveal that the title is a link — and are the only way to the repository
 * or demo.
 *
 * Buttons sit under the text at every width: off to the right they were
 * ~270px from the copy they act on, and the copy column was capped at two
 * thirds of the section to make room for them.
 *
 * `h4`, because the group heading above it is an `h3`.
 */
export const ProjectRow = ({ project }: ProjectRowProps): ReactElement => {
  const hasLinks = Boolean(project.caseStudySlug ?? project.githubUrl ?? project.liveUrl);

  return (
    <article>
      <div className="max-w-content">
        <h4 className="text-h2 text-fg md:text-h2-md">
          {project.caseStudySlug ? (
            <AppLink
              href={`/projects/${project.slug}`}
              className={cn(TITLE_LINK_CLASSES, FOCUS_RING)}
            >
              {project.title}
            </AppLink>
          ) : (
            project.title
          )}
        </h4>

        <p className="mt-3 text-body-lg text-fg-muted md:text-body-lg-md">
          {project.summary}
        </p>

        <p className="mt-4 text-body-lg text-fg md:text-body-lg-md">{project.outcome}</p>

        {project.tags.length > 0 ? (
          <p className="mt-3 text-body-sm text-fg-subtle md:text-body-sm-md">
            {project.tags.join(', ')}
          </p>
        ) : null}
      </div>

      {hasLinks ? (
        <div className="mt-5 flex flex-wrap gap-2 md:mt-4">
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

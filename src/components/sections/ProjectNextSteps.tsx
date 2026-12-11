import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { Button } from '@/components/ui/Button';
import { ChevronRightIcon } from '@/components/ui/icons/ChevronRightIcon';
import { FOCUS_RING } from '@/constants/styles';
import { CASE_STUDY_NAV, CONTACT_ANCHOR } from '@/data/navigation';
import { PROFILE } from '@/data/profile';
import { getNextCaseStudy } from '@/data/projects';
import { cn } from '@/lib/cn';
import type { ProjectType } from '@/types/project.types';

interface ProjectNextStepsProps {
  project: ProjectType;
}

/**
 * The end of a case study. Without it the page stopped at Outcome — the moment
 * a hiring manager is most convinced — and offered nothing but the header.
 * Two exits: keep reading (next case study) or act (contact).
 *
 * A `nav`, not a `section`: it holds links out of the page, not page content,
 * so it adds no heading to the fixed case-study outline (§6.10).
 */
export const ProjectNextSteps = ({ project }: ProjectNextStepsProps): ReactElement => {
  const next = getNextCaseStudy(project.slug);

  return (
    <nav
      aria-label="Case study"
      className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between"
    >
      {next ? (
        <AppLink
          href={`/projects/${next.slug}`}
          className={cn('group flex flex-col gap-1 rounded-md', FOCUS_RING)}
        >
          <span className="text-body-sm text-fg-subtle md:text-body-sm-md">
            {CASE_STUDY_NAV.next}
          </span>
          <span className="inline-flex items-center gap-1 text-h3 text-fg transition-colors duration-150 group-hover:text-accent md:text-h3-md">
            {next.title}
            <ChevronRightIcon width={20} height={20} />
          </span>
        </AppLink>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <p className="text-body-sm text-fg-muted md:text-body-sm-md">
          {CASE_STUDY_NAV.contactPrompt}
        </p>
        <Button href={CONTACT_ANCHOR} variant="secondary">
          {PROFILE.heroCtas.contact}
        </Button>
      </div>
    </nav>
  );
};

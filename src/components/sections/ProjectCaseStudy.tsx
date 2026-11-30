import type { ReactElement } from 'react';

import { CaseStudyBlock } from '@/components/sections/CaseStudyBlock';
import { Badge } from '@/components/ui/Badge';
import type { ProjectType } from '@/types/project.types';

interface ProjectCaseStudyProps {
  project: ProjectType;
}

const BODY_CLASSES = 'text-body text-fg-muted md:text-body-md';

/**
 * The case study body: Problem → Approach → Stack → Outcome, in that fixed order
 * (docs/3-style-preference.md §6.10). The order never varies by project — it is
 * the order a hiring manager reads in, and a page that reorders it makes two
 * case studies incomparable.
 *
 * The candidate's `role` is rendered with Problem rather than under a heading
 * of its own (`1-prd.md` §6).
 *
 * Outcome is set in `fg` against the muted body above it: it is the line the
 * page exists to deliver.
 */
export const ProjectCaseStudy = ({ project }: ProjectCaseStudyProps): ReactElement => (
  <>
    <CaseStudyBlock id="project-problem" title="Problem">
      <p className={BODY_CLASSES}>{project.problem}</p>
      <p className="mt-4 text-body-sm text-fg-subtle md:text-body-sm-md">
        <span className="font-semibold text-fg-muted">My role:</span> {project.role}
      </p>
    </CaseStudyBlock>

    <CaseStudyBlock id="project-approach" title="Approach">
      <p className={BODY_CLASSES}>{project.approach}</p>
    </CaseStudyBlock>

    <CaseStudyBlock id="project-stack" title="Stack">
      <ul className="flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item}>
            <Badge>{item}</Badge>
          </li>
        ))}
      </ul>
    </CaseStudyBlock>

    <CaseStudyBlock id="project-outcome" title="Outcome">
      <p className="text-body-lg text-fg md:text-body-lg-md">{project.outcome}</p>
    </CaseStudyBlock>
  </>
);

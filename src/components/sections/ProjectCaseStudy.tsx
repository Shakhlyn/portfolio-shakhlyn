import type { ReactElement } from 'react';

import { CaseStudyBlock } from '@/components/sections/CaseStudyBlock';
import { CaseStudyChallenges } from '@/components/sections/CaseStudyChallenges';
import { CaseStudyMetrics } from '@/components/sections/CaseStudyMetrics';
import { CaseStudySteps } from '@/components/sections/CaseStudySteps';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';
import type { CaseStudyDetailType } from '@/types/case-study.types';
import type { ProjectType } from '@/types/project.types';

interface ProjectCaseStudyProps {
  project: ProjectType;
  /** Longer material, for the projects that have it. */
  detail?: CaseStudyDetailType;
}

const BODY_CLASSES = 'text-body text-fg-muted md:text-body-md';

/**
 * The case study body: Problem → Approach → Stack → Outcome, in that fixed order
 * (docs/3-style-preference.md §6.10). The order never varies by project — it is
 * the order a hiring manager reads in, and a page that reorders it makes two
 * case studies incomparable.
 *
 * `detail` adds optional sections around those four without reordering them:
 * figures first, How it works and Challenges after Approach, limits at the end.
 *
 * The candidate's `role` is rendered with Problem rather than under a heading
 * of its own (`1-prd.md` §6).
 *
 * Outcome is set in `fg` against the muted body above it: it is the line the
 * page exists to deliver.
 */
export const ProjectCaseStudy = ({
  project,
  detail,
}: ProjectCaseStudyProps): ReactElement => (
  <>
    {detail ? <CaseStudyMetrics metrics={detail.metrics} /> : null}

    <CaseStudyBlock id="project-problem" title="Problem">
      <p className={BODY_CLASSES}>{project.problem}</p>
      <p className="mt-4 text-body-sm text-fg-subtle md:text-body-sm-md">
        <span className="font-semibold text-fg-muted">My role:</span> {project.role}
      </p>
      {detail ? (
        <p className="mt-2 text-body-sm text-fg-subtle md:text-body-sm-md">
          <span className="font-semibold text-fg-muted">Timeline:</span> {detail.timeline}
        </p>
      ) : null}
    </CaseStudyBlock>

    <CaseStudyBlock id="project-approach" title="Approach">
      <p className={BODY_CLASSES}>{project.approach}</p>
    </CaseStudyBlock>

    {detail && detail.steps.length > 0 ? (
      <CaseStudyBlock id="project-steps" title="How it works">
        <CaseStudySteps steps={detail.steps} />
      </CaseStudyBlock>
    ) : null}

    {detail && detail.challenges.length > 0 ? (
      <CaseStudyBlock id="project-challenges" title="Challenges">
        <CaseStudyChallenges challenges={detail.challenges} />
      </CaseStudyBlock>
    ) : null}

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

    {detail && detail.limits.length > 0 ? (
      <CaseStudyBlock id="project-limits" title="Current limits">
        <ul
          className={cn(BODY_CLASSES, 'list-disc space-y-2 pl-6 marker:text-fg-subtle')}
        >
          {detail.limits.map((limit) => (
            <li key={limit}>{limit}</li>
          ))}
        </ul>
      </CaseStudyBlock>
    ) : null}
  </>
);

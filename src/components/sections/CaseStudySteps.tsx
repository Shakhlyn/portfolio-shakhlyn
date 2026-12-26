import type { ReactElement } from 'react';

import type { CaseStudyStepType } from '@/types/case-study.types';

interface CaseStudyStepsProps {
  steps: readonly CaseStudyStepType[];
}

/**
 * The system's main flow as a numbered list. Text rather than a diagram image,
 * so it follows the theme, reflows on a phone, and reads aloud in order.
 */
export const CaseStudySteps = ({ steps }: CaseStudyStepsProps): ReactElement => (
  <ol className="list-decimal space-y-4 pl-6 text-body text-fg-muted marker:text-fg-subtle md:text-body-md">
    {steps.map((step) => (
      <li key={step.title} className="pl-2">
        <span className="font-semibold text-fg">{step.title}.</span> {step.description}
      </li>
    ))}
  </ol>
);

import type { ReactElement } from 'react';

import type { CaseStudyChallengeType } from '@/types/case-study.types';

interface CaseStudyChallengesProps {
  challenges: readonly CaseStudyChallengeType[];
}

/**
 * Problem and solution pairs. The problem is muted and the solution in `fg`:
 * the brighter paragraph is the one that shows the author's work.
 */
export const CaseStudyChallenges = ({
  challenges,
}: CaseStudyChallengesProps): ReactElement => (
  <ul className="space-y-10">
    {challenges.map((challenge) => (
      <li key={challenge.title}>
        <h3 className="text-body-lg font-semibold text-fg md:text-body-lg-md">
          {challenge.title}
        </h3>
        <p className="mt-2 text-body text-fg-muted md:text-body-md">
          {challenge.problem}
        </p>
        <p className="mt-3 text-body text-fg md:text-body-md">{challenge.solution}</p>
      </li>
    ))}
  </ul>
);

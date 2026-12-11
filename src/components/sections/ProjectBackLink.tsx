import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { ChevronLeftIcon } from '@/components/ui/icons/ChevronLeftIcon';
import { FOCUS_RING } from '@/constants/styles';
import { CASE_STUDY_NAV, PROJECTS_ANCHOR } from '@/data/navigation';
import { cn } from '@/lib/cn';

/**
 * Return path above a case study's `h1`. A visitor who arrived from a shared
 * link has no browser history to go back to, and the header nav's "Projects"
 * does not read as "the list this page came from".
 *
 * Targets the `#projects` anchor rather than `/`, so the visitor lands on the
 * cards instead of the hero they have already scrolled past.
 */
export const ProjectBackLink = (): ReactElement => (
  <AppLink
    href={PROJECTS_ANCHOR}
    className={cn(
      'inline-flex items-center gap-1 rounded-sm text-body-sm text-fg-muted transition-colors duration-150 hover:text-fg md:text-body-sm-md',
      FOCUS_RING,
    )}
  >
    <ChevronLeftIcon width={16} height={16} />
    {CASE_STUDY_NAV.back}
  </AppLink>
);

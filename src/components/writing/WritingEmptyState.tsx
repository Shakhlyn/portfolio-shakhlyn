import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { FOCUS_RING, TEXT_LINK } from '@/constants/styles';
import { PROJECTS_ANCHOR } from '@/data/navigation';
import { WRITING_COPY } from '@/data/writing';
import { cn } from '@/lib/cn';

/**
 * What `/writing` shows before the first post (docs/3-style-preference.md
 * §6.9): one honest sentence and a way back to the work. No placeholder posts,
 * no "coming soon" — an empty blog that says so is fine; a fake one is not.
 */
export const WritingEmptyState = (): ReactElement => (
  <div className="py-16 text-center">
    <p className="text-body text-fg-muted md:text-body-md">{WRITING_COPY.empty}</p>
    <p className="mt-3 text-body md:text-body-md">
      <AppLink href={PROJECTS_ANCHOR} className={cn(TEXT_LINK, FOCUS_RING)}>
        {WRITING_COPY.emptyLink}
      </AppLink>
    </p>
  </div>
);

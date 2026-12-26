'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { Section } from '@/components/ui/Section';
import { VIEWPORT_ONCE } from '@/constants/motion';
import { CURRENT_ROLE } from '@/data/currentRole';
import { PROJECTS } from '@/data/projects';
import { useMotionVariants } from '@/hooks/useMotionVariants';

/**
 * Resolved once at module scope: `PROJECTS` and `CURRENT_ROLE` are both module
 * constants. Unresolvable slugs are dropped rather than rendered without a title.
 */
const CURRENT_PROJECTS = CURRENT_ROLE.projects.flatMap((entry) => {
  const project = PROJECTS.find((candidate) => candidate.slug === entry.slug);
  return project ? [{ ...entry, title: project.title }] : [];
});

/** Tabular figures so the two date ranges line up digit for digit. */
const DATE_CLASSES =
  'shrink-0 text-body-sm text-fg-subtle tabular-nums md:text-body-sm-md';

/**
 * Currently (docs/3-style-preference.md §6.3). A status entry, not a card:
 * where the author is now, set like a line in a CV, with each date range
 * right-aligned beside the organisation it belongs to, so neither reads as
 * covering both. Current work leads; the finished placement follows a rule.
 *
 * Availability is no longer repeated here. The hero byline states it and the
 * contact section carries the full sentence, at the point the reader acts.
 *
 * Each project in progress is an entry with its own dates, so a visitor sees
 * what the author is working on now without reading a paragraph.
 * Titles are plain text: the links to the case studies are in Projects, next.
 */
export const CurrentRoleSection = (): ReactElement => {
  const { fadeUp } = useMotionVariants();

  return (
    <Section id="current-role" title="Currently">
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-h3 text-fg md:text-h3-md">
            {CURRENT_ROLE.role}, {CURRENT_ROLE.company}
          </h3>
          <p className={DATE_CLASSES}>{CURRENT_ROLE.companyDateRange}</p>
        </div>

        <p className="mt-5 max-w-content text-body text-fg-muted md:text-body-md">
          {CURRENT_ROLE.summary}
        </p>

        {CURRENT_PROJECTS.length > 0 ? (
          <ul className="mt-4 space-y-4">
            {CURRENT_PROJECTS.map((project) => (
              <li key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h4 className="text-body font-semibold text-fg md:text-body-md">
                    {project.title}
                  </h4>
                  <p className={DATE_CLASSES}>{project.dateRange}</p>
                </div>
                <p className="mt-1 text-body text-fg-muted md:text-body-md">
                  {project.role}
                </p>
              </li>
            ))}
          </ul>
        ) : null}

        {CURRENT_ROLE.stack.length > 0 ? (
          <p className="mt-4 text-body-sm text-fg-subtle md:text-body-sm-md">
            {CURRENT_ROLE.stack.join(', ')}
          </p>
        ) : null}

        <div className="mt-8 border-t border-border pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-body font-semibold text-fg md:text-body-md">
              Previously embedded with {CURRENT_ROLE.client}
            </h3>
            <p className={DATE_CLASSES}>{CURRENT_ROLE.yannaClientDateRange}</p>
          </div>

          <p className="mt-3 max-w-content text-body text-fg-muted md:text-body-md">
            {CURRENT_ROLE.clientSummary}
          </p>
        </div>
      </m.div>
    </Section>
  );
};

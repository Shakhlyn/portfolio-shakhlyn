import type { ReactElement } from 'react';

interface SkillGroupProps {
  /** Capability name, e.g. "Frontend". */
  label: string;
  skills: readonly string[];
}

/**
 * One row of the skills list: capability on the left, the skills as plain
 * comma-separated text on the right.
 *
 * A `dt`/`dd` pair inside the parent `dl`, so a screen reader announces each
 * skill set with its capability — "Frontend: React, React Router, …" — without
 * adding headings to the page outline.
 *
 * Plain text, not badges. Thirty chips in one accent colour read as a texture,
 * not a list; a sentence-shaped row is what the eye scans for a keyword match.
 *
 * Prop-driven and content-agnostic: it never imports from `@/data/`.
 */
export const SkillGroup = ({ label, skills }: SkillGroupProps): ReactElement => (
  <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
    <dt className="text-body-sm font-semibold text-fg md:text-body-sm-md">{label}</dt>
    <dd className="mt-1 text-body text-fg-muted sm:col-span-2 sm:mt-0 md:text-body-md">
      {skills.join(', ')}
    </dd>
  </div>
);

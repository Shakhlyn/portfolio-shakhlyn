'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { ProjectRow } from '@/components/sections/ProjectRow';
import { Section } from '@/components/ui/Section';
import { STAGGER_CARDS, STAGGER_MAX_TOTAL, VIEWPORT_ONCE } from '@/constants/motion';
import { getProjectsByCategory } from '@/data/projects';
import { useMotionVariants } from '@/hooks/useMotionVariants';
import type { ProjectCategory } from '@/types/project.types';

interface ProjectGroup {
  category: ProjectCategory;
  title: string;
}

/** Professional first, then Personal (docs/4-interaction-design.md §5.3). */
const GROUPS: readonly ProjectGroup[] = [
  { category: 'professional', title: 'Professional work' },
  { category: 'personal', title: 'Personal projects' },
];

/**
 * One `h2`, one `h3` per group, one `h4` per project.
 *
 * **A list, not carousels.** The carousels showed three cards at a time and
 * put the rest behind arrow buttons; a scanning recruiter does not press them,
 * so most of the work went unseen. Five projects fit on a page as rows, every
 * outcome visible, and the order in `projects.ts` reads top to bottom.
 *
 * **Groups must read as groups.** Each opens with a heavy `fg` rule and a
 * label at `h2` size (24px, one step under the section's own `h2-md` and above
 * the 20px project titles); rows within it are split by thin `border` lines.
 * With one line weight and a small grey label, a group boundary looked exactly
 * like the gap between two projects.
 *
 * Grouping, not filtering: one data file split by `category`, no controls.
 * An empty group renders nothing; both empty and the section renders `null`,
 * which is also what removes its nav item (`src/data/navigation.ts`).
 */
export const ProjectsSection = (): ReactElement | null => {
  const { fadeUp, staggerContainer } = useMotionVariants();

  const groups = GROUPS.map((group) => ({
    ...group,
    projects: getProjectsByCategory(group.category),
  })).filter((group) => group.projects.length > 0);

  if (groups.length === 0) return null;

  return (
    <Section id="projects" title="Projects">
      <div className="space-y-16 md:space-y-24">
        {groups.map((group) => (
          <div key={group.category}>
            <h3 className="border-t-2 border-fg pt-4 text-h2 text-fg">{group.title}</h3>

            <m.ul
              variants={staggerContainer(
                Math.min(STAGGER_CARDS, STAGGER_MAX_TOTAL / group.projects.length),
              )}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-2 divide-y divide-border"
            >
              {group.projects.map((project) => (
                <m.li key={project.id} variants={fadeUp} className="py-7">
                  <ProjectRow project={project} />
                </m.li>
              ))}
            </m.ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

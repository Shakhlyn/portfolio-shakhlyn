'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { ProjectRow } from '@/components/sections/ProjectRow';
import { Container } from '@/components/ui/Container';
import { VIEWPORT_ONCE } from '@/constants/motion';
import { SCREEN_SECTION } from '@/constants/styles';
import { getProjectsByCategory } from '@/data/projects';
import { useMotionVariants } from '@/hooks/useMotionVariants';
import { cn } from '@/lib/cn';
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

/** The group label's look: a heavy rule over an `h3`-sized line. */
const GROUP_LABEL_CLASSES = 'border-t-2 border-fg pt-4 text-h3 text-fg md:text-h3-md';

/**
 * One `h2`, one `h3` per group, one `h4` per project.
 *
 * **One project per screen.** The home page is a stack of full screens the
 * page settles onto one at a time (docs/4-interaction-design.md §4, decision
 * 27); five projects as rows were ~2000px, so each project is its own screen
 * and snap point instead of the section being one. Not `Section`, which makes
 * the whole section one screen.
 *
 * **The group is on every screen.** Each project screen opens with a heavy rule
 * and its group's name, so a visitor landing mid-list knows whether this is
 * professional or personal work. The first screen of a group carries it as the
 * group's `h3`; the rest repeat it `aria-hidden`, since a screen reader already
 * heard it.
 *
 * Every screen uses the same two-column grid as `Section` from `lg`, with
 * "Projects" in the left column level with the group rule, so a project
 * screen lines up like every other section. Only the first screen's copy is
 * the section's `h2`; the rest are `aria-hidden`. Below `lg` that column is
 * hidden and a small "Projects" line leads each screen instead, which keeps
 * the `h2` in the outline as visually hidden text.
 *
 * Grouping, not filtering: one data file split by `category`, no controls.
 * An empty group renders nothing; both empty and the section renders `null`,
 * which is also what removes its nav item (`src/data/navigation.ts`).
 */
export const ProjectsSection = (): ReactElement | null => {
  const { fadeUp } = useMotionVariants();

  const groups = GROUPS.map((group) => ({
    ...group,
    projects: getProjectsByCategory(group.category),
  })).filter((group) => group.projects.length > 0);

  if (groups.length === 0) return null;

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <Container>
        {groups.map((group, groupIndex) => (
          <ul key={group.category}>
            {group.projects.map((project, index) => {
              const isFirstScreen = groupIndex === 0 && index === 0;

              return (
                <m.li
                  key={project.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className={cn(SCREEN_SECTION, 'py-10')}
                >
                  <div className="lg:grid lg:grid-cols-4 lg:gap-12">
                    <div>
                      {isFirstScreen ? (
                        <h2
                          id="projects-heading"
                          tabIndex={-1}
                          className="sr-only text-h2 text-fg focus-visible:outline-none md:text-h2-md lg:not-sr-only"
                        >
                          Projects
                        </h2>
                      ) : (
                        <p
                          aria-hidden="true"
                          className="hidden text-h2 text-fg md:text-h2-md lg:block"
                        >
                          Projects
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-3">
                      <p
                        aria-hidden="true"
                        className="mb-3 text-body-sm font-semibold text-fg-subtle md:text-body-sm-md lg:hidden"
                      >
                        Projects
                      </p>

                      {index === 0 ? (
                        <h3 className={GROUP_LABEL_CLASSES}>{group.title}</h3>
                      ) : (
                        <p aria-hidden="true" className={GROUP_LABEL_CLASSES}>
                          {group.title}
                        </p>
                      )}

                      <div className="mt-8 md:mt-10">
                        <ProjectRow project={project} />
                      </div>
                    </div>
                  </div>
                </m.li>
              );
            })}
          </ul>
        ))}
      </Container>
    </section>
  );
};

import type { ReactElement } from 'react';

import { ProjectRow } from '@/components/sections/ProjectRow';
import { PagedSection } from '@/components/ui/PagedSection';
import { getProjectsByCategory } from '@/data/projects';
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
 * **One project per screen** (docs/4-interaction-design.md §4, decision 27):
 * as rows, the list ran to thousands of pixels. `PagedSection` pins the title and owns
 * the screens; this component only decides what goes on each.
 *
 * **The group is on every screen.** Each project screen opens with a heavy rule
 * and its group's name, so a visitor landing mid-list knows whether this is
 * professional or personal work. The first screen of a group carries it as the
 * group's `h3`; the rest repeat it `aria-hidden`, since a screen reader already
 * heard it.
 *
 * Grouping, not filtering: one data file split by `category`, no controls.
 * An empty group adds no screens; with both empty the section renders nothing,
 * which is also what removes its nav item (`src/data/navigation.ts`).
 */
export const ProjectsSection = (): ReactElement => {
  const screens = GROUPS.flatMap((group) =>
    getProjectsByCategory(group.category).map((project, index) => ({
      id: project.id,
      content: (
        <>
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
        </>
      ),
    })),
  );

  return <PagedSection id="projects" title="Projects" screens={screens} />;
};

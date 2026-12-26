import type { ReactElement } from 'react';

import { ProjectModules } from '@/components/sections/ProjectModules';
import { ProjectRow } from '@/components/sections/ProjectRow';
import { PagedSection } from '@/components/ui/PagedSection';
import { getProjectPlatform, getProjectsByCategory } from '@/data/projects';
import type {
  ProjectCategory,
  ProjectPlatformType,
  ProjectType,
} from '@/types/project.types';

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

interface ProjectScreen {
  platform?: ProjectPlatformType;
  /** One project, or every module of `platform`. */
  projects: [ProjectType, ...ProjectType[]];
}

/** One screen per project, except that modules of one platform share the first's. */
const groupByPlatform = (projects: readonly ProjectType[]): ProjectScreen[] => {
  const screens: ProjectScreen[] = [];

  for (const project of projects) {
    const platform = project.platformId
      ? getProjectPlatform(project.platformId)
      : undefined;
    const shared = platform
      ? screens.find((screen) => screen.platform?.id === platform.id)
      : undefined;

    if (shared) shared.projects.push(project);
    else screens.push({ platform, projects: [project] });
  }

  return screens;
};

/**
 * One `h2`, one `h3` per group, one `h4` per project.
 *
 * **One project per screen** (docs/4-interaction-design.md §4, decision 27):
 * as rows, the list ran to thousands of pixels. `PagedSection` pins the title and owns
 * the screens; this component only decides what goes on each.
 *
 * Modules of one platform are the exception: they share a screen under the
 * platform's name (`ProjectModules`).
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
    groupByPlatform(getProjectsByCategory(group.category)).map((entry, index) => ({
      id: entry.platform?.id ?? entry.projects[0].id,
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
            {entry.platform ? (
              <ProjectModules platform={entry.platform} modules={entry.projects} />
            ) : (
              <ProjectRow project={entry.projects[0]} />
            )}
          </div>
        </>
      ),
    })),
  );

  return <PagedSection id="projects" title="Projects" screens={screens} />;
};

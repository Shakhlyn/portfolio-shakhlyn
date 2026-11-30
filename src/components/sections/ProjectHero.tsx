import type { ReactElement } from 'react';

import type { ProjectType } from '@/types/project.types';

interface ProjectHeroProps {
  project: ProjectType;
}

/**
 * The head of a case study page (docs/3-style-preference.md §6.10).
 *
 * `h1` here, not `h4`: this is a page, not a row. `tabIndex={-1}` is what
 * `useRouteFocus` moves focus to on route change.
 *
 * The summary is set at `statement` size — the same treatment the home page
 * gives its one sentence — so each case study opens on what the work was.
 * The stack is not repeated here; it has its own section below.
 *
 * The image is above the fold on this route, so it is never `loading="lazy"`.
 */
export const ProjectHero = ({ project }: ProjectHeroProps): ReactElement => (
  <header>
    <h1
      tabIndex={-1}
      className="text-h3 text-accent focus-visible:outline-none md:text-h3-md"
    >
      {project.title}
    </h1>

    <p className="mt-4 max-w-statement text-statement text-balance text-fg">
      {project.summary}
    </p>

    {project.image ? (
      <div className="mt-10 overflow-hidden rounded-lg border border-border bg-surface-hover">
        <img
          src={project.image.src}
          srcSet={project.image.srcSet}
          /* Full container width: the case study's lead image, not a thumbnail.
             A phone still takes the 640w candidate. */
          sizes="(min-width: 1152px) 1120px, 92vw"
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          fetchPriority="high"
          decoding="async"
          className="aspect-video w-full object-cover"
        />
      </div>
    ) : null}
  </header>
);

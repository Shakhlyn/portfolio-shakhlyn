import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { FOCUS_RING, TEXT_LINK } from '@/constants/styles';
import { cn } from '@/lib/cn';
import type { ProjectPlatformType, ProjectType } from '@/types/project.types';

interface ProjectModulesProps {
  platform: ProjectPlatformType;
  modules: readonly ProjectType[];
}

/**
 * Several modules of one platform, sharing a screen. The platform takes the
 * `h4` a single project would have and each module is an `h5` under it.
 *
 * Tighter than `ProjectRow` so two fit on a laptop screen: body-size text, and
 * a text link in place of the button. The link names its module for a screen
 * reader, which would otherwise hear "Case study" twice.
 */
export const ProjectModules = ({
  platform,
  modules,
}: ProjectModulesProps): ReactElement => (
  <article className="max-w-content">
    <h4 className="text-h2 text-fg md:text-h2-md">{platform.name}</h4>
    <p className="mt-2 text-body text-fg-muted md:text-body-md">{platform.summary}</p>

    <ul className="mt-6 space-y-6">
      {modules.map((module) => (
        <li key={module.id}>
          <h5 className="text-h3 text-fg md:text-h3-md">{module.title}</h5>
          <p className="mt-2 text-body text-fg-muted md:text-body-md">{module.summary}</p>
          <p className="mt-2 text-body text-fg md:text-body-md">{module.outcome}</p>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-body-sm text-fg-subtle md:text-body-sm-md">
            {module.tags.length > 0 ? <p>{module.tags.join(', ')}</p> : null}
            {module.caseStudySlug ? (
              <AppLink
                href={`/projects/${module.slug}`}
                className={cn(TEXT_LINK, FOCUS_RING)}
              >
                Case study<span className="sr-only">: {module.title}</span>
              </AppLink>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  </article>
);

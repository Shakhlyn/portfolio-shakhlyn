import type { ReactElement } from 'react';

import { SpaEntry } from '@/app/[[...slug]]/SpaEntry';
import { PROJECTS } from '@/data/projects';

/**
 * Temporary: mounts the existing React Router app unchanged, one route for
 * every path, while E19 moves the routes onto the App Router (E19-T03 deletes
 * this file). A static export must list every path it serves.
 */
export const generateStaticParams = (): { slug: string[] }[] => [
  { slug: [] },
  { slug: ['resume'] },
  { slug: ['writing'] },
  ...PROJECTS.map((project) => ({ slug: ['projects', project.slug] })),
];

export const dynamicParams = false;

const CatchAllPage = (): ReactElement => <SpaEntry />;

export default CatchAllPage;

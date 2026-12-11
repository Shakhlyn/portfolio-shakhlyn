import type { NavItemType } from '@/types/navigation.types';

/**
 * Anchor targets the scroll spy observes, in DOM order: the nav's anchor items.
 *
 * Only sections that have a nav entry belong here — #current-role and #skills
 * are part of the scan path but have no nav item
 * (docs/4-interaction-design.md §1), so highlighting nothing while they are in
 * view is correct.
 *
 * Derived from the items the header is given rather than imported from
 * `src/data/navigation.ts`: that module reads the project list, and importing
 * it from a client component put every project's copy into the JavaScript of
 * every route.
 */
export const getAnchorSectionIds = (items: readonly NavItemType[]): string[] =>
  items.flatMap((item) => (item.kind === 'anchor' ? [item.sectionId] : []));

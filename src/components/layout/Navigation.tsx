'use client';

import { usePathname } from 'next/navigation';
import type { ReactElement } from 'react';

import { AppLink } from '@/components/ui/AppLink';
import { Button } from '@/components/ui/Button';
import { FOCUS_RING } from '@/constants/styles';
import { cn } from '@/lib/cn';
import { isRouteActive } from '@/lib/isRouteActive';
import type { NavItemType } from '@/types/navigation.types';

interface NavigationProps {
  /** From `getNavItems`, resolved at build time by `SiteShell`. */
  items: readonly NavItemType[];
  /** Section id currently in view, from the scroll spy. Null off the home route. */
  activeSectionId: string | null;
  className?: string;
}

const ITEM_BASE = 'text-body-sm rounded-sm px-1 py-1 transition-colors duration-150';

/**
 * Desktop navigation, `lg` and up.
 *
 * Anchor items are `AppLink`s to `/#section`. That single form covers both
 * cases the docs require: on the home route it changes only the hash, and from
 * /writing or /resume it changes the pathname too — either way `useHashScroll`
 * resolves the scroll and focus after paint. The one click handler lives in
 * `AppLink`, so no nav item carries its own scroll code.
 *
 * Blog and Resume use route-active state (the pathname), never section state
 * (docs/4-interaction-design.md §3).
 */
export const Navigation = ({
  items,
  activeSectionId,
  className,
}: NavigationProps): ReactElement => {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-6">
        {items.map((item) => {
          if (item.kind === 'route' && item.emphasised) {
            return (
              <li key={item.label}>
                {/* Resume leaves the page, so it looks like a different kind of action (§3). */}
                <Button href={item.path} variant="secondary" size="sm">
                  {item.label}
                </Button>
              </li>
            );
          }

          if (item.kind === 'route') {
            return (
              <li key={item.label}>
                <AppLink
                  href={item.path}
                  aria-current={isRouteActive(pathname, item.path) ? 'page' : undefined}
                  className={cn(
                    ITEM_BASE,
                    FOCUS_RING,
                    isRouteActive(pathname, item.path)
                      ? 'border-b-2 border-accent text-fg'
                      : 'border-b-2 border-transparent text-fg-muted hover:text-fg',
                  )}
                >
                  {item.label}
                </AppLink>
              </li>
            );
          }

          const isActive = activeSectionId === item.sectionId;

          return (
            <li key={item.label}>
              <AppLink
                href={`/#${item.sectionId}`}
                // Colour is never the sole indicator — the underline carries it too
                // (docs/3-style-preference.md §2.5).
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  ITEM_BASE,
                  FOCUS_RING,
                  isActive
                    ? 'border-b-2 border-accent text-fg'
                    : 'border-b-2 border-transparent text-fg-muted hover:text-fg',
                )}
              >
                {item.label}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

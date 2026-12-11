import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { focusSection } from '@/lib/focusSection';
import { onHashNavigate } from '@/lib/hashNavigation';
import { whenElementReady } from '@/lib/whenElementReady';

/**
 * Resolves `/#section` to a scroll and a focus move, in both of the ways a
 * visitor can arrive at one (docs/4-interaction-design.md §3):
 *
 * - **Arriving** — a cold hit on https://site/#contact, or clicking Contact on
 *   /resume, which changes the pathname. Runs on mount and on every pathname
 *   change, reading the hash from `window.location` at effect time: Next writes
 *   the URL during the commit, so it is current here and not yet during render.
 *   Waits for the target rather than a fixed frame count, since the incoming
 *   page may still be mounting.
 * - **Same page** — an `AppLink` click or a hand-edited hash on the page
 *   already showing, announced by `onHashNavigate`. Still deferred a frame,
 *   even though the section is already in the DOM: the click that announced it
 *   may also close the mobile sheet, whose focus trap restores focus to the
 *   hamburger as it unmounts. Focusing during the click would lose to that.
 *   After paint, the section wins (§3 asks for "after paint" anyway).
 */
export const useHashScroll = (): void => {
  const pathname = usePathname();

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (!sectionId) return;

    return whenElementReady({
      find: () => document.getElementById(sectionId),
      run: () => {
        focusSection(sectionId);
      },
    });
  }, [pathname]);

  useEffect(() => {
    let cancelPending: (() => void) | undefined;

    const unsubscribe = onHashNavigate((sectionId) => {
      cancelPending?.();
      cancelPending = whenElementReady({
        find: () => document.getElementById(sectionId),
        run: () => {
          focusSection(sectionId);
        },
      });
    });

    return () => {
      unsubscribe();
      cancelPending?.();
    };
  }, []);
};

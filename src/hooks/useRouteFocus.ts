import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { whenElementReady } from '@/lib/whenElementReady';

/**
 * Scrolling moves the eye, not the keyboard.
 *
 * On route change, resets scroll and moves focus to the new page's h1. Without
 * this a keyboard or screen reader user is left at the old page's position and
 * hears nothing announced — the most common serious accessibility failure in
 * client-routed sites (docs/2-architecture.md §8).
 */
export const useRouteFocus = (): void => {
  const pathname = usePathname();
  const previousPathRef = useRef<string | null>(null);

  useEffect(() => {
    const isFirstRender = previousPathRef.current === null;
    previousPathRef.current = pathname;

    /*
     * Nothing to manage on first load: the browser has already positioned the
     * document, and focus legitimately starts at the top. Forcing a scroll here
     * would also fight browser scroll restoration and native hash resolution.
     */
    if (isFirstRender) return;

    /*
     * The hash wins when one is present. Arriving at /#about from /writing is a
     * pathname change too, and resetting scroll to the top here would land a
     * cross-route anchor at the top of the home page. useHashScroll owns that
     * case. Read at effect time: Next has written the URL by now.
     */
    if (window.location.hash) return;

    /*
     * Next commits the new page in the same render as the pathname change, so
     * the h1 found here is the incoming page's. There is no exit animation to
     * wait out (E19 decision 7); the frame wait only covers a page that is
     * still mounting.
     */
    return whenElementReady({
      find: () => document.querySelector<HTMLElement>('main h1'),
      run: (heading) => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        heading.focus({ preventScroll: true });
      },
      // Falling back to <main> means focus is never simply lost.
      onTimeout: () => {
        window.scrollTo({ top: 0, behavior: 'auto' });
        document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
      },
    });
  }, [pathname]);
};

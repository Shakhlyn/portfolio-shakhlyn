import { useCallback, useSyncExternalStore } from 'react';

/**
 * Tracks a media query. Needed because the mobile sheet closes when the
 * viewport crosses `lg` (docs/4-interaction-design.md §3), which requires
 * observing the breakpoint rather than reading it once.
 *
 * `useSyncExternalStore` rather than `useState` + an effect: the page is
 * prerendered, so there is no `window` on the first render. The server
 * snapshot is `false` — the mobile layout, which is also what CSS shows first
 * below `lg` — and the client value takes over during hydration without a
 * mismatch.
 */
export const useMediaQuery = (query: string): boolean => {
  const subscribe = useCallback(
    (onChange: () => void): (() => void) => {
      const mediaQueryList = window.matchMedia(query);
      mediaQueryList.addEventListener('change', onChange);

      return () => {
        mediaQueryList.removeEventListener('change', onChange);
      };
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
};

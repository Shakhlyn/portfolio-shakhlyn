import { useCallback, useSyncExternalStore } from 'react';

/**
 * True once the page is scrolled beyond `threshold` pixels.
 *
 * The scroll listener is throttled with requestAnimationFrame:
 * docs/4-interaction-design.md §4 permits exactly two scroll-linked effects and
 * calls them "both cheap", which an unthrottled scroll handler is not.
 *
 * `useSyncExternalStore` so the prerendered page has an answer (not scrolled)
 * and a page restored already-scrolled corrects itself during hydration,
 * rather than reading `window` in a `useState` initializer the server cannot
 * run. The snapshot is a boolean, so scrolling within one side of the
 * threshold re-renders nothing.
 */
export const useScrolledPast = (threshold: number): boolean => {
  const subscribe = useCallback((onChange: () => void): (() => void) => {
    let frame = 0;

    const handleScroll = (): void => {
      if (frame !== 0) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        onChange();
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);

  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  );
};

'use client';

import { m } from 'motion/react';
import { usePathname } from 'next/navigation';
import type { ReactElement, ReactNode } from 'react';
import { useEffect } from 'react';

import { useMotionVariants } from '@/hooks/useMotionVariants';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Whether the app has painted once. Module scope rather than a ref or state
 * because the React Compiler rules forbid both reading a ref during render and
 * setting state from an effect, and this value is needed *during* render. It is
 * write-once for the lifetime of the tab, and nothing re-renders when it flips —
 * it is only read when a keyed child mounts, which next happens on a route
 * change, by which time it is already `true`. The effect never runs during
 * prerendering, so every page's HTML is rendered as a first paint.
 */
let hasPaintedOnce = false;

/**
 * Animation 5 (docs/4-interaction-design.md §8): confirms the page changed.
 *
 * **Enter only.** Under the App Router, `children` is already the incoming
 * page by the time the pathname changes, so an `AnimatePresence` exit would
 * fade out the *new* page's content under the old key. Freezing the outgoing
 * tree needs Next's private router context, which is not worth a dependency on
 * internals for 200ms of fade (E19 decision 7).
 *
 * Keyed on pathname only. An in-page anchor jump is not a page change.
 *
 * **The first load must not fade the whole page in**, and that is expressed on
 * this element's own `initial`. `<AnimatePresence initial={false}>` would make
 * every descendant skip its `initial` too, silently disabling the hero and
 * every scroll reveal (found in E10).
 */
export const PageTransition = ({ children }: PageTransitionProps): ReactElement => {
  const pathname = usePathname();
  const { pageTransition } = useMotionVariants();

  const isFirstPaint = !hasPaintedOnce;
  useEffect(() => {
    hasPaintedOnce = true;
  }, []);

  return (
    <m.div
      key={pathname}
      variants={pageTransition}
      // `false` renders at the animate state: no page-level fade on arrival,
      // while children keep their own mount and scroll-reveal animations.
      initial={isFirstPaint ? false : 'initial'}
      animate="animate"
    >
      {children}
    </m.div>
  );
};

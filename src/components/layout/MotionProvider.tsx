'use client';

import { domAnimation, LazyMotion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * `LazyMotion` + the `m` component is what keeps Motion out of the critical
 * path. The full `motion` component statically pulls the whole animation
 * engine — layout projection, drag, gestures — into the bundle, and this site
 * animates `opacity` and `transform` and nothing else. `domAnimation` carries
 * exactly that feature set.
 *
 * `strict` makes the saving enforceable: importing `motion` anywhere in the
 * tree now throws at render rather than quietly re-adding the weight it was
 * removed to shed. Use `m` (docs/2-architecture.md §7, Animation Strategy).
 *
 * A client component that takes server-rendered children: the boundary is
 * this provider, not the page under it.
 */
export const MotionProvider = ({ children }: MotionProviderProps): ReactElement => (
  <LazyMotion features={domAnimation} strict>
    {children}
  </LazyMotion>
);

import type { ReactElement, ReactNode } from 'react';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageTransition } from '@/components/layout/PageTransition';
import { RouteEffects } from '@/components/layout/RouteEffects';
import { SocialRail } from '@/components/layout/SocialRail';
import { FOCUS_RING } from '@/constants/styles';
import { getNavItems } from '@/data/navigation';
import { cn } from '@/lib/cn';
import { getPublishedPosts } from '@/services/writing.service';

interface SiteShellProps {
  children: ReactNode;
}

/**
 * The app shell, rendered by `src/app/layout.tsx` around every route.
 *
 * A server component: the interactive pieces (Header, PageTransition,
 * RouteEffects, the rail's tiles) are client components of their own, so the
 * footer and the skip link ship no JavaScript. Being a server component is also
 * what lets it count published posts on disk to decide whether the nav shows
 * Blog. Errors inside a page are caught
 * by `src/app/error.tsx`, which Next mounts inside `children`.
 */
export const SiteShell = ({ children }: SiteShellProps): ReactElement => (
  <>
    <RouteEffects />

    {/* First focusable element on every page (docs/4-interaction-design.md §9). */}
    <a
      href="#main"
      className={cn(
        'sr-only rounded-md border border-accent bg-bg px-4 py-2 text-fg focus-visible:not-sr-only focus-visible:absolute focus-visible:top-3 focus-visible:left-3 focus-visible:z-50',
        FOCUS_RING,
      )}
    >
      Skip to content
    </a>

    <Header navItems={getNavItems(getPublishedPosts().length > 0)} />

    {/* pt-16 clears the fixed header so content is never underneath it. */}
    <main id="main" tabIndex={-1} className="pt-16 focus-visible:outline-none">
      <PageTransition>{children}</PageTransition>
    </main>

    {/*
      After <main> and before <footer>, matching the tab order in
      docs/4-interaction-design.md §9. It renders visually left but is
      supplementary, so it must not sit between the header and page content in
      the tab order (§7). Outside PageTransition so it does not fade on route
      change (2-architecture.md §6).
    */}
    <SocialRail />

    <Footer />
  </>
);

'use client';

import { m } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import { Container } from '@/components/ui/Container';
import { VIEWPORT_ONCE } from '@/constants/motion';
import { SCREEN_SECTION } from '@/constants/styles';
import { useMotionVariants } from '@/hooks/useMotionVariants';
import { cn } from '@/lib/cn';

interface SectionScreen {
  /** Stable React key, unique within the section. */
  id: string;
  content: ReactNode;
}

interface PagedSectionProps {
  /** In-page anchor target, e.g. `projects`. */
  id: string;
  title: string;
  /** One entry per full screen, in scroll order. Empty renders nothing. */
  screens: readonly SectionScreen[];
}

/** Shared by the pinned title and every screen, so their tops line up. */
const PINNED_TOP_OFFSET = 'lg:pt-[15svh]';

/**
 * A home-page section that spans several screens. `Section` is the one-screen
 * version; switch to this one when the content needs a second screen
 * (docs/4-interaction-design.md §4, decision 28).
 *
 * **From `lg` the title is pinned and only the screens move.** One `h2` sits in
 * the left column of the same grid `Section` uses, while the screens scroll
 * past in the right. Its sticky box is a full screen tall, so it is released
 * exactly when the last screen leaves rather than lingering beside it. Screens
 * start at a shared offset instead of centring, or the pinned title would line
 * up with some of them and not others.
 *
 * Below `lg` there is no left column: the `h2` is visually hidden and a small
 * `aria-hidden` copy of the title leads each screen instead.
 */
export const PagedSection = ({
  id,
  title,
  screens,
}: PagedSectionProps): ReactElement | null => {
  const { fadeUp } = useMotionVariants();

  if (screens.length === 0) return null;

  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <Container className="lg:grid lg:grid-cols-4 lg:gap-12">
        <div>
          <div
            className={cn(
              'lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)]',
              PINNED_TOP_OFFSET,
            )}
          >
            {/* tabIndex -1 so anchor navigation can move focus here without adding a tab stop. */}
            <h2
              id={`${id}-heading`}
              tabIndex={-1}
              className="sr-only text-h2 text-fg focus-visible:outline-none md:text-h2-md lg:not-sr-only"
            >
              {title}
            </h2>
          </div>
        </div>

        <ul className="lg:col-span-3">
          {screens.map((screen) => (
            <m.li
              key={screen.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className={cn(SCREEN_SECTION, 'py-10 lg:justify-start', PINNED_TOP_OFFSET)}
            >
              <p
                aria-hidden="true"
                className="mb-3 text-body-sm font-semibold text-fg-subtle md:text-body-sm-md lg:hidden"
              >
                {title}
              </p>

              {screen.content}
            </m.li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

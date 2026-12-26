import type { ReactElement, ReactNode } from 'react';

import { Container } from '@/components/ui/Container';
import { SCREEN_SECTION } from '@/constants/styles';
import { cn } from '@/lib/cn';

interface SectionProps {
  /** In-page anchor target, e.g. `projects`. */
  id: string;
  title: string;
  children: ReactNode;
  description?: string;
  className?: string;
}

/**
 * Owns section vertical rhythm, the anchor id, and the h2
 * (docs/3-style-preference.md §5.4).
 *
 * **One layout for every section.** From `lg` the heading takes the first of
 * four columns and the content the other three, so headings line up down the
 * page and the content column keeps a readable measure without a `max-w` on
 * every paragraph. Below `lg` it stacks. The rule above each section is the
 * only separator — sections are not boxed.
 *
 * The heading is sticky inside its column on `lg`, so if the content outgrows
 * the screen the reader keeps the label in view.
 *
 * **Each section is one screen** (`SCREEN_SECTION`): a viewport tall, content
 * centred, and a snap point. The header offset comes from `scroll-padding-top`
 * on the page (src/styles/index.css), not a per-section scroll margin. Content
 * that needs several screens belongs in `PagedSection`, which pins the title.
 *
 * Section renders its own Container; callers must not wrap children in a second
 * one.
 */
export const Section = ({
  id,
  title,
  children,
  description,
  className,
}: SectionProps): ReactElement => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={cn(SCREEN_SECTION, 'py-10 md:py-14', className)}
  >
    <Container>
      {/* The rule lives here, not on Container: Container's box includes its
          gutters, so a border on it would overhang the content edges. */}
      <div className="border-t border-border pt-8 md:pt-10 lg:grid lg:grid-cols-4 lg:gap-12">
        <div>
          <div className="lg:sticky lg:top-24">
            {/* tabIndex -1 so anchor navigation can move focus here without adding a tab stop. */}
            <h2
              id={`${id}-heading`}
              tabIndex={-1}
              className="text-h2 text-fg focus-visible:outline-none md:text-h2-md"
            >
              {title}
            </h2>

            {description ? (
              <p className="mt-3 text-body-sm text-fg-muted md:text-body-sm-md">
                {description}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-8 lg:col-span-3 lg:mt-1">{children}</div>
      </div>
    </Container>
  </section>
);

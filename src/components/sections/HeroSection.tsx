'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { SocialLinks } from '@/components/layout/SocialLinks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { STAGGER_CARDS } from '@/constants/motion';
import { SCREEN_SECTION } from '@/constants/styles';
import { CONTACT_ANCHOR, RESUME_ROUTE } from '@/data/navigation';
import { PROFILE } from '@/data/profile';
import { useMotionVariants } from '@/hooks/useMotionVariants';
import { cn } from '@/lib/cn';

/**
 * The hero. Not the `Section` primitive: that renders an `h2` and the section
 * grid, while the hero needs the page's single `h1` and its own rhythm.
 *
 * **The statement is the hero, not the name.** The name, role, and availability
 * sit in a compact byline, and the one sentence about how the author works is
 * set at `statement` size beneath it. That sentence is the only oversized type
 * on the page; everything else stays quiet so it carries.
 *
 * **The portrait is a round avatar beside the name** — 84px, 96px from `md`,
 * 144px from `lg` — with the byline type stepped up alongside it so the two
 * read as one unit. Large enough to recognise the face, small enough that the
 * statement stays the dominant element and the CTAs stay above the fold.
 *
 * The h1 is still the name alone (docs/2-architecture.md §8): it is the page's
 * subject. Heading level is semantics, not size (§3.3), so a byline-sized h1
 * under a larger paragraph is correct.
 *
 * Load-bearing for navigation: `id="home"` (scroll spy) and `tabIndex={-1}` on
 * the h1 (`focusSection`). Like every home section it is one screen and a snap
 * point (`SCREEN_SECTION`).
 *
 * Motion is the page's one orchestrated entrance: byline, statement, then
 * actions, staggered once on load. Sections below reveal plainly.
 */
export const HeroSection = (): ReactElement => {
  const { fadeUp, staggerContainer } = useMotionVariants();
  const portrait = PROFILE.layout === 'split' ? PROFILE.portrait : undefined;

  return (
    <section id="home" className={cn(SCREEN_SECTION, 'py-10')}>
      <Container>
        <m.div
          variants={staggerContainer(STAGGER_CARDS)}
          initial="hidden"
          animate="visible"
        >
          <m.div variants={fadeUp} className="flex items-center gap-4 md:gap-5 lg:gap-6">
            {portrait ? (
              <img
                src={portrait.src}
                srcSet={portrait.srcSet}
                // Mirrors the size classes below, largest query first.
                sizes="(min-width: 1024px) 144px, (min-width: 768px) 96px, 84px"
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                // Above the fold: never lazy.
                fetchPriority="high"
                decoding="async"
                className="size-21 shrink-0 rounded-full border border-border object-cover md:size-24 lg:size-36"
              />
            ) : null}

            <div className="min-w-0">
              <h1
                tabIndex={-1}
                className="text-h2 text-fg focus-visible:outline-none md:text-h2-md"
              >
                {PROFILE.name}
              </h1>
              <p className="mt-1 text-body text-fg-muted md:text-body-lg-md">
                {PROFILE.roleFraming}
              </p>
              <p className="text-body text-accent md:text-body-lg-md">
                {PROFILE.availability}
              </p>
            </div>
          </m.div>

          <m.p
            variants={fadeUp}
            className="mt-10 max-w-statement text-statement text-balance text-fg md:mt-14"
          >
            {PROFILE.valueProposition}
          </m.p>

          <m.div variants={fadeUp} className="mt-10 md:mt-14">
            {/* Wraps rather than shrinking: both stay ≥44px tall at 320px. */}
            <div className="flex flex-wrap items-center gap-3">
              <Button href={RESUME_ROUTE} size="lg">
                {PROFILE.heroCtas.resume}
              </Button>
              <Button href={CONTACT_ANCHOR} variant="secondary" size="lg">
                {PROFILE.heroCtas.contact}
              </Button>
            </div>

            {/* Below `sm` only, where the social rail is hidden. A CSS
                breakpoint, not a useMediaQuery branch — these links must not
                wait on hydration. */}
            <SocialLinks className="mt-6 sm:hidden" />
          </m.div>
        </m.div>
      </Container>
    </section>
  );
};

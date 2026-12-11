'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { SocialLinks } from '@/components/layout/SocialLinks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { STAGGER_CARDS } from '@/constants/motion';
import { CONTACT_ANCHOR, RESUME_ROUTE } from '@/data/navigation';
import { PROFILE } from '@/data/profile';
import { useMotionVariants } from '@/hooks/useMotionVariants';

/**
 * The hero. Not the `Section` primitive: that renders an `h2` and the section
 * grid, while the hero needs the page's single `h1` and its own rhythm.
 *
 * **The statement is the hero, not the name.** The name, role, and availability
 * sit in a compact byline with the portrait — the way an article credits its
 * author — and the one sentence about how the author works is set at
 * `statement` size beneath it. That sentence is the only oversized type on the
 * page; everything else stays quiet so it carries.
 *
 * The h1 is still the name alone (docs/2-architecture.md §8): it is the page's
 * subject. Heading level is semantics, not size (§3.3), so a byline-sized h1
 * under a larger paragraph is correct.
 *
 * Load-bearing for navigation: `id="home"` (scroll spy), `scroll-mt-20` (fixed
 * header), and `tabIndex={-1}` on the h1 (`focusSection`).
 *
 * Motion is the page's one orchestrated entrance: byline, statement, then
 * actions, staggered once on load. Sections below reveal plainly.
 */
export const HeroSection = (): ReactElement => {
  const { fadeUp, staggerContainer } = useMotionVariants();
  const portrait = PROFILE.layout === 'split' ? PROFILE.portrait : undefined;

  return (
    <section id="home" className="scroll-mt-20 pt-16 pb-6 md:pt-28 md:pb-10">
      <Container>
        <m.div
          variants={staggerContainer(STAGGER_CARDS)}
          initial="hidden"
          animate="visible"
        >
          <m.div variants={fadeUp} className="flex items-center gap-4">
            {portrait ? (
              <img
                src={portrait.src}
                srcSet={portrait.srcSet}
                // Rendered at 56–64px; the 400w candidate covers 3× DPR.
                sizes="64px"
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                // Above the fold: never lazy. `object-top` keeps the face in a
                // square crop of the 3:4 source.
                fetchPriority="high"
                decoding="async"
                className="size-14 shrink-0 rounded-full border border-border object-cover object-top md:size-16"
              />
            ) : null}

            <div>
              <h1
                tabIndex={-1}
                className="text-h3 text-fg focus-visible:outline-none md:text-h3-md"
              >
                {PROFILE.name}
              </h1>
              <p className="mt-0.5 text-body-sm text-fg-muted md:text-body-sm-md">
                {PROFILE.roleFraming}
              </p>
              <p className="text-body-sm text-accent md:text-body-sm-md">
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

            {PROFILE.stack.length > 0 ? (
              <p className="mt-6 text-body-sm text-fg-subtle md:text-body-sm-md">
                Works in {PROFILE.stack.join(', ')}
              </p>
            ) : null}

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

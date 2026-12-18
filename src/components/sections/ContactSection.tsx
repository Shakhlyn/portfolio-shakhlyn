'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { SocialLinks } from '@/components/layout/SocialLinks';
import { ContactForm } from '@/components/sections/ContactForm';
import { Section } from '@/components/ui/Section';
import { VIEWPORT_ONCE } from '@/constants/motion';
import { FOCUS_RING, TEXT_LINK } from '@/constants/styles';
import { CONTACT } from '@/data/contact';
import { CURRENT_ROLE } from '@/data/currentRole';
import { CONTACT_EMAIL } from '@/data/profile';
import { useMotionVariants } from '@/hooks/useMotionVariants';
import { cn } from '@/lib/cn';

/**
 * Contact (docs/3-style-preference.md §6.8).
 *
 * **Direct first, form second.** The copy already says email is the fastest
 * way to get a reply, so the address leads at a size that reads as the
 * section's action, and the form follows for anyone who prefers it.
 *
 * The availability sentence opens the section: it is the one line that tells
 * a recruiter what to write about, placed where they decide to write.
 *
 * One reveal for the whole block.
 */
export const ContactSection = (): ReactElement => {
  const { fadeUp } = useMotionVariants();

  return (
    <Section id="contact" title="Contact">
      <m.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        // Two columns from lg so the section fits one screen: who to reach and
        // how on the left, the form on the right. Stacked below lg.
        className="grid gap-14 lg:grid-cols-2 lg:gap-12"
      >
        <div>
          <p className="text-body-lg text-fg md:text-body-lg-md">
            {CURRENT_ROLE.availability}
          </p>

          <p className="mt-3 text-body text-fg-muted md:text-body-md">
            {CONTACT.directDescription}
          </p>

          {/*
          The address as real, selectable characters — not an icon, not a label
          reading "Email me". A recruiter must be able to drag-select and copy
          it; the anchor is a convenience on top (5-epic-list.md E13).
        */}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={cn(
              'mt-4 inline-block text-h3 break-all md:text-h3-md',
              TEXT_LINK,
              FOCUS_RING,
            )}
          >
            {CONTACT_EMAIL}
          </a>

          <SocialLinks className="mt-5" />
        </div>

        <div>
          <h3 className="text-h3 text-fg md:text-h3-md">{CONTACT.formHeading}</h3>

          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </m.div>
    </Section>
  );
};

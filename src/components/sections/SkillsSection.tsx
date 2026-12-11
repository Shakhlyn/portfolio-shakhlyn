'use client';

import { m } from 'motion/react';
import type { ReactElement } from 'react';

import { SkillGroup } from '@/components/sections/SkillGroup';
import { Section } from '@/components/ui/Section';
import { VIEWPORT_ONCE } from '@/constants/motion';
import { SKILL_GROUPS } from '@/data/skills';
import { useMotionVariants } from '@/hooks/useMotionVariants';

/**
 * The capability list a recruiter scans for keyword matches
 * (docs/3-style-preference.md §6.6). Groups render in data order.
 *
 * A group with no skills renders nothing; every group empty and the section
 * renders `null`. No proficiency field exists on `SkillGroupType`, which is
 * what makes "no proficiency bars" enforceable rather than a matter of restraint.
 *
 * One reveal for the whole list — nothing inside it staggers.
 */
export const SkillsSection = (): ReactElement | null => {
  const { fadeUp } = useMotionVariants();

  const groups = SKILL_GROUPS.filter((group) => group.skills.length > 0);
  if (groups.length === 0) return null;

  return (
    <Section id="skills" title="Skills">
      <m.dl
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="-mt-4 divide-y divide-border"
      >
        {groups.map((group) => (
          <SkillGroup key={group.id} label={group.label} skills={group.skills} />
        ))}
      </m.dl>
    </Section>
  );
};

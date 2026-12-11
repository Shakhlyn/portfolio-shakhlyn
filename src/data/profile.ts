import portraitSrc from '@/assets/portrait.webp';
import portraitSrc128 from '@/assets/portrait-128.webp';
import type { ProfileType } from '@/types/profile.types';

/**
 * Names, titles, and links are from the CV and are real.
 *
 * **This file now carries no figures at all**, invented or otherwise. The two
 * placeholders it used to hold left with the long value proposition in RV-T02,
 * and the year counts went with them for being stale rather than invented — see
 * the note on `valueProposition` below. The marker string is deliberately not
 * written out here: `grep -rn` for it across `src/` is the E18 deploy gate, and
 * a mention in a comment reports this file as still carrying one.
 *
 * The employer is **not** named in this file either. The Currently panel names
 * it once, with a placement and dates attached (RV-T02).
 *
 * `layout` is the hero switch (docs/4-interaction-design.md §5.1). Set to 'split'
 * now that a portrait exists; 'stacked' drops the image and the column with it,
 * and the slot reserves its space either way.
 */
export const PROFILE: ProfileType = {
  name: 'Shaokh Al Mahmud Shakhlyn',
  wordmark: 'Shakhlyn',
  roleFraming: 'Full-stack engineer in Dhaka, Bangladesh',
  /*
   * Availability sits in the hero byline: "is this person looking?" is the
   * first thing a recruiter needs. Restates `CURRENT_ROLE.availability` — no new
   * claim.
   */
  availability: 'Open to full-stack roles',
  // CV-true. Order is the order a recruiter scans for.
  stack: ['TypeScript', 'React', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB'],
  /*
   * One sentence, and deliberately about *how* rather than *where*: the
   * Currently panel one screen below carries the employer, the placement, the
   * dates, and what the current work is (RV-T02). The employer name appears
   * once on this page, and it is not here.
   *
   * **No year count.** The previous copy claimed "2.5 years of experience" and
   * "nearly 2 years" at the current employer; `CURRENT_ROLE.companyDateRange`
   * starts Mar 2024, so the current role alone has since outgrown both. They were
   * true when written and went stale in place. A replacement is the author's to
   * supply — inventing one is exactly what AGENTS.md §13 forbids, and the panel's
   * date ranges are a real tenure signal in the meantime.
   */
  valueProposition:
    'I own features end to end — from clarifying what a requirement actually asks for, through shipping it, to supporting it in production.',
  // Sentence case, and named for what happens on click.
  heroCtas: {
    resume: 'View resume',
    contact: "Let's talk",
  },
  layout: 'split',
  /**
   * The hero byline's round avatar, rendered at 56–64px. Encoded from the
   * supplied 1683×1766 photo (1.7 MB) down to 256px wide for a 3× display
   * (21 KB) plus a 128px variant (6 KB) that most screens pick. Re-encoding
   * also drops the original's EXIF block, which carried GPS coordinates —
   * never publish a phone photo as-is. `object-top` in the hero keeps the face
   * in the square crop.
   *
   * The original is not committed any more; recover it from git history
   * (`git log -- src/assets/portrait.jpg`) to re-crop.
   */
  portrait: {
    src: portraitSrc.src,
    srcSet: `${portraitSrc128.src} 128w, ${portraitSrc.src} 256w`,
    width: 256,
    height: 269,
    alt: 'Shaokh Al Mahmud Shakhlyn',
  },
  social: {
    email: 'mailto:shakhlyn.sh.du@gmail.com',
    linkedin: 'https://linkedin.com/in/shakhlyn',
    github: 'https://github.com/shakhlyn',
    x: 'https://x.com/Shakhlyn',
  },
};

/** Rendered as selectable text in the contact section, so it is copyable without JS. */
export const CONTACT_EMAIL = 'shakhlyn.sh.du@gmail.com';

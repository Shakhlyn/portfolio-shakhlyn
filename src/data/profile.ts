import portraitSrc from '@/assets/portrait.webp';
import portraitSrc480 from '@/assets/portrait-480.webp';
import portraitSrc720 from '@/assets/portrait-720.webp';
import portraitAvatarSrc from '@/assets/portrait-avatar.webp';
import portraitAvatarSrc128 from '@/assets/portrait-avatar-128.webp';
import portraitAvatarSrc192 from '@/assets/portrait-avatar-192.webp';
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
 * `layout` is the hero switch (docs/4-interaction-design.md §5.1). 'split'
 * renders the portrait beside the name; 'stacked' drops it.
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
   * The hero portrait. `avatar` is a square face crop of the supplied
   * 1683×1766 photo (1.7 MB), shown as a 56–96px circle beside the name: 288px
   * for 96px at 3×, plus 128 and 192 variants. The rest is a wider 4:5 crop of
   * the same photo (800×1000 from x=565, y=320: head and shoulders), opened
   * in a dialog when the avatar is clicked: encoded at its native 800×1000
   * plus 480 and 720 variants, fetched only once the dialog opens.
   * Re-encoding drops the original's EXIF block, which carried GPS
   * coordinates — never publish a phone photo as-is.
   *
   * The original is not committed any more; recover it from git history
   * (`git log -- src/assets/portrait.jpg`) to re-crop.
   */
  portrait: {
    src: portraitSrc.src,
    srcSet: `${portraitSrc480.src} 480w, ${portraitSrc720.src} 720w, ${portraitSrc.src} 800w`,
    width: 800,
    height: 1000,
    alt: 'Shaokh Al Mahmud Shakhlyn',
    avatar: {
      src: portraitAvatarSrc.src,
      srcSet: `${portraitAvatarSrc128.src} 128w, ${portraitAvatarSrc192.src} 192w, ${portraitAvatarSrc.src} 288w`,
      width: 288,
      height: 288,
    },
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

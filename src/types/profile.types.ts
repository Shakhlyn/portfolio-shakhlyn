/** One encoded image: the fallback `src`, its intrinsic size, and its candidates. */
export interface PortraitSourceType {
  src: string;
  width: number;
  height: number;
  /**
   * Candidate set for `srcset`, widest last, each entry a `<url> <width>w` pair.
   * `src` stays the widest candidate so a browser without `srcset` support gets
   * a correct image rather than none.
   */
  srcSet?: string;
}

/**
 * The hero portrait, as two crops: `avatar` is a tight face crop shown as the
 * round byline image, the rest is a wider photo shown only when the avatar is
 * clicked. Two crops, not one image scaled, because at avatar size a wide
 * photo's face is too small to recognise.
 */
export interface PortraitType extends PortraitSourceType {
  /** Real alt text — the person's name. Never empty for the hero portrait. */
  alt: string;
  avatar: PortraitSourceType;
}

export interface SocialLinksType {
  /**
   * Every link is optional. A link the person does not have is omitted, never
   * set to '' or '#' — that is what makes the no-dead-links rule enforceable at
   * the type level rather than by discipline (docs/2-architecture.md §11).
   */
  github?: string;
  linkedin?: string;
  x?: string;
  email?: string;
}

/**
 * Which hero layout renders (docs/4-interaction-design.md §5.1).
 *
 * An explicit discriminator, never inferred from whether `portrait` happens to
 * be populated: layout and artwork are two independent decisions, and deriving
 * one from the other means the `split` layout cannot be built or reviewed until
 * a photograph exists.
 */
export type HeroLayout = 'stacked' | 'split';

/**
 * Hero CTA labels. `1-prd.md` §6 lists these under required Hero Content, so
 * they live in data like every other piece of copy, not in the component.
 */
export interface HeroCtaLabelsType {
  /** Primary CTA, to the /resume route. */
  resume: string;
  /** Secondary CTA, to the #contact anchor. */
  contact: string;
}

export interface ProfileType {
  /** Full name. Used as the hero h1. */
  name: string;
  /**
   * Short display name for the header wordmark. Separate from `name` because
   * the full legal name does not fit an h-16 bar at 320px, and deriving it by
   * slicing `name` would hardcode an assumption about name structure.
   */
  wordmark: string;
  /** Target role framing, e.g. "Full-stack & AI Engineer". */
  roleFraming: string;
  /** Short availability line under the name in the hero byline. */
  availability: string;
  /**
   * The stack named in the hero, in the order a recruiter should read it. Kept
   * apart from `roleFraming` so the role reads as a role and the keywords as a
   * list, rather than one long line joined by a dash.
   */
  stack: readonly string[];
  /**
   * Value proposition — **one sentence**, and about how the author works rather
   * than where.
   *
   * There is no `currentPositionRole` / `currentPositionCompany` pair here any
   * more. The Currently panel one screen below renders the same two strings as
   * its `h3`, with a placement and a date range attached, so the hero's copy was
   * the same words with less information (RV-T02).
   */
  valueProposition: string;
  social: SocialLinksType;
  heroCtas: HeroCtaLabelsType;
  /** Selects the hero layout. Required, so a profile can never omit the choice. */
  layout: HeroLayout;
  /**
   * The portrait that fills the `split` layout's slot. Optional because the
   * slot is aspect-ratio-locked and reserves its space without it — a missing
   * photograph is never a broken layout (docs/4-interaction-design.md §5.1).
   */
  portrait?: PortraitType;
}

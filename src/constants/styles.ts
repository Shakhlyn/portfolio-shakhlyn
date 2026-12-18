/**
 * The focus ring, defined once and used by every interactive element
 * (docs/3-style-preference.md §4.5).
 *
 * focus-visible: only, never focus: (AGENTS.md §10). `focus:` fires on mouse
 * click and makes every button look permanently selected.
 */
export const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

/**
 * A home-page screen: at least one viewport tall minus the fixed h-16 header,
 * content centred vertically, and a snap point the page must stop at
 * (`snap-always`), so a fast flick still moves one screen, not three.
 * `svh` rather than `vh` so a phone's collapsing URL bar does not resize it.
 * The calc is arbitrary because no token expresses "viewport minus header".
 */
export const SCREEN_SECTION =
  'flex min-h-[calc(100svh-4rem)] snap-start snap-always flex-col justify-center';

/** Visually hidden, but present in the accessibility tree. */
export const SR_ONLY = 'sr-only';

/** Appended to the accessible name of any link that opens a new tab. */
export const NEW_TAB_LABEL = '(opens in a new tab)';

/**
 * Inline text link: accent text with a quiet underline that firms up on hover.
 * Shared so every in-copy link on the page reads as the same thing.
 */
export const TEXT_LINK =
  'rounded-sm text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-150 hover:decoration-accent';

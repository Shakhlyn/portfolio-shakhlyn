import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * The custom type scale from `src/styles/index.css` (`--text-*` in `@theme`).
 *
 * tailwind-merge only recognises Tailwind's built-in sizes (`text-sm`,
 * `text-lg`, …). Anything else after `text-` is assumed to be a **colour**, so
 * `text-body-sm text-accent-strong` was read as two conflicting colours and the
 * size was silently dropped — and `text-on-accent text-body` dropped the label
 * colour from every primary button. Registering the scale as font sizes puts
 * size and colour back in separate conflict groups.
 *
 * Must list every `--text-<name>` size token in `@theme`. A token missing here
 * reintroduces the bug for that one size, with no error anywhere.
 */
const FONT_SIZE_TOKENS = [
  'display',
  'display-md',
  'display-name',
  'h1',
  'h1-md',
  'h2',
  'h2-md',
  'h3',
  'h3-md',
  'body',
  'body-md',
  'body-sm',
  'body-sm-md',
  'body-lg',
  'body-lg-md',
  'code',
  'code-md',
  'eyebrow',
];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: FONT_SIZE_TOKENS }],
    },
  },
});

/**
 * Merges class names, resolving Tailwind conflicts so a caller's `className`
 * can override a component's own defaults instead of producing `px-4 px-6` and
 * depending on stylesheet order.
 *
 * Every conditional class in the codebase goes through this — never template
 * string concatenation (AGENTS.md §6).
 */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));

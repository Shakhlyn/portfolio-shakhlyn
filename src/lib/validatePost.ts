import {
  POST_DATE_PATTERN,
  POST_SUMMARY_MAX,
  POST_TAG_PATTERN,
  POST_TAGS_MAX,
  POST_TITLE_MAX,
} from '@/constants/writing';
import type { WritingPostMetaType } from '@/types/writing.types';

/** Frontmatter as written by the author, before anything is derived from the file. */
export type PostFrontmatterType = Omit<WritingPostMetaType, 'slug' | 'readingMinutes'>;

const KNOWN_FIELDS = new Set([
  'title',
  'summary',
  'date',
  'updated',
  'tags',
  'draft',
  'cover',
]);

/**
 * YAML reads an unquoted `date: 2026-12-15` as a JavaScript Date at UTC
 * midnight, and a quoted one as a string. Both are accepted; both come out as
 * the plain calendar date that was written.
 */
const toIsoDate = (value: unknown): string | undefined => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === 'string' && POST_DATE_PATTERN.test(value)) {
    return Number.isNaN(Date.parse(value)) ? undefined : value;
  }
  return undefined;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Narrows a post's raw frontmatter, or throws naming the file and the field.
 *
 * Throwing is the point: it runs inside `next build`, so a mistyped date or an
 * over-long summary stops the deploy instead of shipping a post whose preview
 * card is cut mid-word. Unknown fields fail too — `sumary:` is a typo that
 * would otherwise silently publish a post with no description.
 *
 * Hand-written rather than a schema library, like `validateProjects.ts`: seven
 * fields do not justify a dependency.
 */
export const parsePostFrontmatter = (
  data: unknown,
  file: string,
): PostFrontmatterType => {
  const fail = (field: string, problem: string): never => {
    throw new Error(`${file}: "${field}" ${problem}`);
  };

  if (!isRecord(data)) return fail('frontmatter', 'is missing or not a YAML mapping');

  for (const key of Object.keys(data)) {
    if (!KNOWN_FIELDS.has(key))
      fail(key, `is not a known field (${[...KNOWN_FIELDS].join(', ')})`);
  }

  const { title, summary, date, updated, tags = [], draft = false, cover } = data;

  if (typeof title !== 'string' || !title.trim()) return fail('title', 'is required');
  if (title.length > POST_TITLE_MAX)
    fail('title', `is over ${POST_TITLE_MAX} characters`);

  if (typeof summary !== 'string' || !summary.trim())
    return fail('summary', 'is required');
  if (summary.length > POST_SUMMARY_MAX) {
    fail('summary', `is ${summary.length} characters; the limit is ${POST_SUMMARY_MAX}`);
  }

  const isoDate = toIsoDate(date) ?? fail('date', 'must be a YYYY-MM-DD date');

  const isoUpdated = updated === undefined ? undefined : toIsoDate(updated);
  if (updated !== undefined && isoUpdated === undefined) {
    fail('updated', 'must be a YYYY-MM-DD date');
  }
  if (isoUpdated !== undefined && isoUpdated < isoDate)
    fail('updated', 'is before "date"');

  if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === 'string')) {
    return fail('tags', 'must be a list of strings');
  }
  if (tags.length > POST_TAGS_MAX)
    fail('tags', `has ${tags.length}; the limit is ${POST_TAGS_MAX}`);
  const badTag = tags.find((tag) => !POST_TAG_PATTERN.test(tag));
  if (badTag !== undefined)
    fail('tags', `"${badTag}" must be lowercase letters, digits, and hyphens`);

  if (typeof draft !== 'boolean') return fail('draft', 'must be true or false');

  if (cover !== undefined && (typeof cover !== 'string' || !cover.startsWith('/'))) {
    fail('cover', 'must be a root path under public/, e.g. /writing/<slug>/cover.png');
  }

  return {
    title: title.trim(),
    summary: summary.trim(),
    date: isoDate,
    ...(isoUpdated ? { updated: isoUpdated } : {}),
    tags,
    draft,
    ...(typeof cover === 'string' ? { cover } : {}),
  };
};

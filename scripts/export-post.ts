/**
 * Writes a post's DEV and Hashnode copies, each pointing back to this site as
 * the canonical source (docs/6-writing-guide.md, E14-T08).
 *
 *   yarn export-post <slug>
 *
 * → export/<slug>.dev.md       paste whole into DEV; its frontmatter carries
 *                              canonical_url, tags, and the cover
 * → export/<slug>.hashnode.md  paste as the body; set the canonical in settings
 *
 * Run with Node's built-in TypeScript type stripping, which is why it imports
 * the site constants straight from their `.ts` files: the domain is written
 * once, in src/constants/site.ts, and every exported URL comes from there.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

import { SITE_URL } from '../src/constants/site.ts';
import { POST_TAGS_MAX, WRITING_CONTENT_DIR } from '../src/constants/writing.ts';

const EXPORT_DIR = 'export';

const say = (line: string): void => {
  process.stdout.write(`${line}\n`);
};

const slug = process.argv[2];
if (!slug) {
  throw new Error('Pass a slug: yarn export-post <slug>');
}

const source = readFileSync(path.join(WRITING_CONTENT_DIR, `${slug}.md`), 'utf8');
const { data, content } = matter(source);

if (data.draft === true) {
  // A copy published before the original exists has nothing to point back to.
  throw new Error(`${slug} is still a draft. Publish it on the site first.`);
}

const title = String(data.title);
const summary = String(data.summary);
const tags: string[] = Array.isArray(data.tags) ? data.tags.map(String) : [];
const cover = typeof data.cover === 'string' ? data.cover : undefined;
const url = new URL(`/writing/${slug}`, SITE_URL).toString();

/**
 * Root-relative links and images become absolute on this domain, so they still
 * resolve on DEV and Hashnode. Fenced code is left exactly as written — a
 * snippet that happens to contain `](/` is code, not a link.
 */
const absolutise = (markdown: string): string =>
  markdown
    .split(/(^```[\s\S]*?^```)/m)
    .map((part, index) =>
      index % 2 === 1
        ? part
        : part
            .replace(/\]\(\//g, `](${SITE_URL}/`)
            .replace(/src="\//g, `src="${SITE_URL}/`),
    )
    .join('');

/** DEV accepts lowercase alphanumeric tags only — `config-driven` is refused. */
const toDevTag = (tag: string): string => tag.toLowerCase().replace(/[^a-z0-9]/g, '');

const body = absolutise(content).trim();
const footer = `\n\n---\n\n*Originally published at [${url.replace(/^https?:\/\//, '')}](${url}).*\n`;

const devFrontmatter = [
  '---',
  `title: ${JSON.stringify(title)}`,
  // Left unpublished so the copy is previewed on DEV before it goes out.
  'published: false',
  `description: ${JSON.stringify(summary)}`,
  `tags: ${tags.map(toDevTag).filter(Boolean).slice(0, POST_TAGS_MAX).join(', ')}`,
  `canonical_url: ${url}`,
  ...(cover ? [`cover_image: ${new URL(cover, SITE_URL).toString()}`] : []),
  '---',
].join('\n');

mkdirSync(EXPORT_DIR, { recursive: true });
const devFile = path.join(EXPORT_DIR, `${slug}.dev.md`);
const hashnodeFile = path.join(EXPORT_DIR, `${slug}.hashnode.md`);

writeFileSync(devFile, `${devFrontmatter}\n\n${body}${footer}`);
writeFileSync(hashnodeFile, `${body}${footer}`);

say(`→ ${devFile}`);
say(`→ ${hashnodeFile}`);
say(`Canonical: ${url}`);
say('Hashnode: paste the body, then set "Originally published at" to the canonical.');

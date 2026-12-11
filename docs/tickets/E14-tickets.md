# E14 — Writing / Blog

Implementation tickets for `docs/5-epic-list.md` E14. One ticket, one commit.

The **Global Definition of Done** in `5-epic-list.md` applies to every ticket here and is
not repeated in any of them.

Depends on **E19** (static export): every post is prerendered, so its title and preview
card reach the unfurlers that a shared post link depends on.

**No post is written by these tickets.** `AGENTS.md` §13 forbids inventing content, and
`1-prd.md` §6 lists placeholder posts as never acceptable. The blog ships empty and
correct: `/writing` shows its honest empty state, stays `noindex`, and the nav hides Blog
until the author publishes the first post. Every ticket is verified against a temporary
post that is deleted before its commit.

---

## Decisions taken before writing these tickets

| #   | Question                                                     | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Where posts live                                             | **`content/writing/<slug>.md`**, filename = slug. Outside `src/` because it is content, not code: the author edits it in any editor, and it is what the cross-post script reads. Images under `public/writing/<slug>/`, referenced by root path                                                                                                                                                                                                |
| 2   | MDX for project case studies too, as the source guide had it | **No.** Case studies are already structured, typed data rendered by `CaseStudyBlock`; there is nothing in them a component would embed, and moving them to MDX would trade compile-time types for frontmatter. Posts are **plain Markdown**, which is also what makes cross-posting a copy-paste: DEV and Hashnode render Markdown, not JSX                                                                                                    |
| 3   | Content tooling: Velite, or a small service                  | **A service, `src/services/writing.service.ts`**, reading the files at build time from server components. Velite would generate types into an ignored folder, so `yarn typecheck` on a fresh clone would fail until a build ran. The service is gray-matter + a unified pipeline, and the frontmatter check is hand-written narrowing in `src/lib/validatePost.ts` — the repo's existing pattern (`validateProjects.ts`), so no schema library |
| 4   | Dependencies                                                 | Said out loud per `AGENTS.md` §13: `gray-matter`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-slug`, `rehype-autolink-headings`, `rehype-stringify`, `@shikijs/rehype` + `shiki`, `unist-util-visit`, `@tailwindcss/typography`. **All of them run at build time only**: no post page ships the Markdown pipeline or the highlighter to the browser                                                                      |
| 5   | Raw HTML in a post                                           | **Dropped.** `remark-rehype` runs without `allowDangerousHtml`, so the pipeline cannot emit a `<script>` even from a careless paste, and posts stay portable to DEV and Hashnode                                                                                                                                                                                                                                                               |
| 6   | Drafts                                                       | **`draft: true` in frontmatter.** Drafts render under `yarn dev`, and in a build only when `SHOW_DRAFTS=true` — for a host's preview builds. A draft is always `noindex` and never in the sitemap or the feed, even when shown                                                                                                                                                                                                                 |
| 7   | `/writing/[slug]` with zero published posts                  | **One sentinel param that renders the 404.** A static export refuses an empty `generateStaticParams` (found in E19). With no posts the route yields one reserved slug whose page calls `notFound()`, so `out/writing/` holds a single not-found file and nothing else                                                                                                                                                                          |
| 8   | Code highlighting in two themes                              | **Shiki's dual themes as CSS variables** (`github-light` / `github-dark`), switched by the `.dark` class in `index.css`. One HTML render serves both themes; no client-side highlighter                                                                                                                                                                                                                                                        |
| 9   | Images in posts and layout shift                             | **Dimensions read at build time.** A rehype step reads each local image's size with `sharp` (already a devDependency) and writes `width`, `height`, `loading="lazy"`, and `decoding="async"`. A Markdown image otherwise has no dimensions, which is CLS on every post with a screenshot                                                                                                                                                       |
| 10  | Nav: when does Blog appear                                   | **When a published post exists, computed at build time.** `SiteShell` (a server component) counts posts and passes the nav items down; the client header never touches the file system                                                                                                                                                                                                                                                         |
| 11  | URL                                                          | **`/writing/<slug>`**, the route E03 reserved. The nav label stays "Blog"                                                                                                                                                                                                                                                                                                                                                                      |

---

### E14-T01 — Record the blog decisions in the source docs

**Commit:** `docs: specify the Markdown blog`

- Modify: `AGENTS.md` §2, §3, §13 · `docs/2-architecture.md` §3, §5, §7, §8 ·
  `docs/5-epic-list.md` E14 · this file, `E14-status.md`, `README.md`, `STATUS.md`.

**Acceptance:** `grep -n "No MDX dependency in v1" docs/` returns nothing current;
`yarn format:check` passes.

### E14-T02 — Content service: Markdown posts to HTML at build time

**Commit:** `feat(writing): load and render Markdown posts at build time`

- Add: `src/services/writing.service.ts` (list, find, render), `src/lib/validatePost.ts`,
  `src/lib/rehypeImageSize.ts`, `content/writing/.gitkeep`.
- Replace: `src/data/writing.ts` (the typed stub) and `WritingPostType`.
- Drafts per decision 6.

**Acceptance**

- A post with a missing `title`, a `summary` over 160 characters, a non-ISO `date`, or
  five tags fails `yarn build` naming the file and the field.
- Fenced code renders highlighted in both themes with no client JavaScript.
- A local image renders with its real `width` and `height`.

### E14-T03 — The `/writing` index and its empty state

**Commit:** `feat(writing): list posts on /writing with an honest empty state`

- Add: `WritingCard`, `WritingEmptyState`; rewrite `WritingPage`.

**Acceptance**

- With no posts: one sentence and a link back to Projects, `noindex`, no Blog nav item.
- With posts: rows newest first — title `h3`, date in `fg-subtle` mono, summary in
  `fg-muted` — separated by dividers (`3-style-preference.md` §6.9).

### E14-T04 — The post page

**Commit:** `feat(writing): render each post on its own prerendered page`

- Add: `src/app/writing/[slug]/page.tsx`, `WritingPostPage`, prose and code styles in
  `index.css`.
- Metadata: `og:type=article`, `publishedTime`, `modifiedTime`, tags, canonical.

**Acceptance**

- `out/writing/<slug>.html` exists per published post, with the post body in the HTML.
- Prose reads in both themes at the 68-character measure; headings are linkable.
- An unknown slug is the host's 404; a draft is `noindex`.

### E14-T05 — A generated preview image per post

**Commit:** `feat(writing): generate a preview card for every post`

- Add: `src/app/writing/[slug]/og.png/route.tsx`, a `force-static` route handler rendered
  at build time. Not the `opengraph-image` convention: under a static export it writes a
  file with no extension, which a static host serves as `application/octet-stream`.

**Acceptance:** each post's `og:image` points at a 1200×630 PNG in `out/` that a static
host serves as `image/png`.

### E14-T06 — RSS feed, sitemap, and feed discovery

**Commit:** `feat(writing): publish an RSS feed and list posts in the sitemap`

- Add: `src/app/rss.xml/route.ts` (`force-static`); posts and `/writing` in `sitemap.ts`
  once published; `<link rel="alternate" type="application/rss+xml">` in the layout.

**Acceptance:** `out/rss.xml` validates as RSS 2.0; drafts never appear in it.

### E14-T07 — Blog in the nav once a post exists

**Commit:** `feat(nav): show Blog once a published post exists`

**Acceptance:** with zero posts the nav matches today's; with one, Blog appears in both
navs, marks itself current on `/writing` and on a post.

### E14-T08 — Cross-post export script

**Commit:** `feat(writing): export posts for DEV and Hashnode with a canonical link`

- Add: `scripts/export-post.mjs`, `yarn export-post <slug>`; `export/` git-ignored.

**Acceptance**

- Root-relative links and images become absolute on `SITE_URL`; code blocks are left
  alone.
- The DEV copy's frontmatter carries `canonical_url`, `published: false`, and at most four
  tags reduced to what DEV accepts (lowercase alphanumeric).

### E14-T09 — Writing guide and post template

**Commit:** `docs: add the writing guide and a post template`

- Add: `docs/6-writing-guide.md`, `docs/templates/post.md`.

# E14 — Writing / Blog · Status

Tickets: [E14-tickets.md](E14-tickets.md) · Overview: [STATUS.md](STATUS.md)

Last updated: **2026-12-11** · **9 of 9 done**

| Ticket  | Title                                        | Status | Notes     |
| ------- | -------------------------------------------- | ------ | --------- |
| E14-T01 | Record the blog decisions in the source docs | ✅     | Docs only |
| E14-T02 | Content service: Markdown posts to HTML      | ✅     | See §1    |
| E14-T03 | The `/writing` index and its empty state     | ✅     | See §1    |
| E14-T04 | The post page                                | ✅     | See §1    |
| E14-T05 | A generated preview image per post           | ✅     | See §1    |
| E14-T06 | RSS feed, sitemap, and feed discovery        | ✅     | See §1    |
| E14-T07 | Blog in the nav once a post exists           | ✅     | See §1    |
| E14-T08 | Cross-post export script                     | ✅     | See §1    |
| E14-T09 | Writing guide and post template              | ✅     | See §1    |

## 1. Notes

**T02.** Verified against a temporary post (deleted before commit): TypeScript fences
render as Shiki spans carrying both themes' colours as CSS variables; an unknown fence
language falls back to plain text instead of failing; GFM tables render; a local image
gains `width="1200" height="630"`, `loading="lazy"`, `decoding="async"`; and a raw
`<script>` in the Markdown is dropped from the output. Each frontmatter failure — missing
title, 161-character summary, non-ISO date, five tags, an uppercase tag, an unknown field
(`sumary`), `updated` before `date` — throws naming the file and the field, and a bad post
fails `yarn build`. YAML's unquoted dates (parsed as `Date`) and quoted ones both come
out as the written calendar date.

`sharp` stays a devDependency: `rehypeImageSize` runs inside `next build`, where
devDependencies are installed, and never in the browser.

**T03.** With a temporary published post and a draft (both deleted before commit): a
production build lists the post and not the draft, and `/writing` drops its `noindex`; a
`SHOW_DRAFTS=true` build lists both, the draft marked with a Draft badge. With no posts:
the one-sentence empty state with a link to `/#projects`, and `noindex, nofollow`.
Checked at 1280 light and 390 dark. The row title is an `h2` (spec said `h3`): nothing
sits between it and the page `h1`, so `h3` would skip a level — §6.9 amended.

**T04.** Against a temporary post with lists, a quote, a table, fenced TypeScript, an
image, and in-article links (deleted before commit): `out/writing/<slug>.html` carries the
rendered body, `og:type=article`, `article:published_time`, `article:modified_time`, one
`article:tag` per tag, and its canonical. Checked at 1280 light and 390 dark with no page
horizontal scroll (wide code scrolls inside its block). With zero posts the route builds
one `_.html` holding the 404 (decision 7).

Three defects found in the browser and fixed before commit:

- Prose headings rendered at the plugin's 700–800, past the 600 ceiling of the type scale,
  and at 500 where their self-link inherited the plugin's link weight.
- Inline code showed the plugin's literal backticks.
- **In-article `#links` broke Back.** A heading's self-link or a link to a section is raw
  HTML, so it pushed a history entry without Next's router state; going Home and pressing
  Back changed the URL but left the home page showing. A delegated listener
  (`useHashLinkClicks`) now routes every plain same-page `#link` through
  `navigateToHash`, the skip link included. `focusSection` also gives a target heading
  `tabindex="-1"` when it has none, so focus follows the scroll instead of staying on the
  clicked link.

**T05.** `out/writing/<slug>/og.png` is a 1200×630 PNG with the post's title, the host,
and its tags, served as `image/png` by `yarn preview`; the post's `og:image` and
`twitter:image` point at it, absolute. **Next's `opengraph-image` convention was tried
first and rejected:** the export wrote `opengraph-image` with no extension (served as
`application/octet-stream`), and the route's explicit `openGraph.images` overrode it in
the tags anyway. A route handler named `og.png` fixes both.

**T06.** In a `SHOW_DRAFTS=true` build with one published post and one draft (both
deleted before commit), the draft renders at its URL but is absent from `out/rss.xml`
and `out/sitemap.xml`. The feed parses as XML; a title and summary full of `&`, `<`,
and `>` round-trip intact; `pubDate` is RFC 822; tags become `<category>`. The sitemap
gains `/writing` (lastmod = newest post) and the post (lastmod = `updated`). With no
posts the feed is a valid empty channel and the sitemap is unchanged. Every page's head
links the feed — restated in each route's `alternates`, since a canonical there would
otherwise replace it.

**T07.** With no posts `out/index.html` has no Blog item; with one temporary post it does,
between Projects and Contact. Blog is `aria-current="page"` on `/writing` and on a post,
at 1280 and in the 390 sheet, and on nothing at `/`. The count is read by `SiteShell` (a
server component) and passed down as `navItems`, so the client header never touches the
file system.

**T08.** Against a temporary post: `](/resume)`, `![…](/writing/…)`, and a raw
`<img src="/…">` became absolute on `SITE_URL`, while a `](/…)` inside a fenced block was
left alone. The DEV copy carries `published: false`, `canonical_url`, `cover_image`, and
tags reduced to what DEV accepts (`config-driven` → `configdriven`). A draft is refused.
The script is TypeScript run by Node's built-in type stripping, so it imports `SITE_URL`
from `src/constants/site.ts` instead of repeating the domain; that needs Node 22.18+. The
project now targets the current LTS, Node 26: `engines.node` is `>=26`, pinned in
`.nvmrc`. It is linted but outside `yarn typecheck`, whose config does not allow `.ts`
import extensions.

**T09.** `docs/6-writing-guide.md` covers the workflow, the frontmatter rules, drafts,
Markdown that works here, what to write, confidentiality for client work, a pre-publish
checklist, and cross-posting. `docs/templates/post.md` builds as-is as a draft (checked
with `SHOW_DRAFTS=true`).

## 2. Open — the author's

**No post exists.** The blog ships empty by design: `/writing` shows its empty state and
stays `noindex`, the nav has no Blog item, and neither the sitemap nor the feed mentions
writing. The first published post switches all four on.

## 3. Revised after the epic

**The empty state became a "coming soon" panel**, at the author's request: three faded
placeholder rows (bars only, hidden from screen readers) above a dashed panel with a
heading, one sentence reusing the approved `/writing` description, and links to the RSS
feed and the projects. The rule it keeps from §6.9 is the one that matters: no invented
post titles, dates, or summaries. `/writing` stays `noindex` and the nav still hides Blog
until a post is published.

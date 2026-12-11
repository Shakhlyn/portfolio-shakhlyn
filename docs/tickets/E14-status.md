# E14 — Writing / Blog · Status

Tickets: [E14-tickets.md](E14-tickets.md) · Overview: [STATUS.md](STATUS.md)

Last updated: **2026-12-11**

| Ticket  | Title                                        | Status | Notes     |
| ------- | -------------------------------------------- | ------ | --------- |
| E14-T01 | Record the blog decisions in the source docs | ✅     | Docs only |
| E14-T02 | Content service: Markdown posts to HTML      | ✅     | See §1    |
| E14-T03 | The `/writing` index and its empty state     | ✅     | See §1    |
| E14-T04 | The post page                                | ⬜     |           |
| E14-T05 | A generated preview image per post           | ⬜     |           |
| E14-T06 | RSS feed, sitemap, and feed discovery        | ⬜     |           |
| E14-T07 | Blog in the nav once a post exists           | ⬜     |           |
| E14-T08 | Cross-post export script                     | ⬜     |           |
| E14-T09 | Writing guide and post template              | ⬜     |           |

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

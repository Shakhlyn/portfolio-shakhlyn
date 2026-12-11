# E19 — Next.js Static Export · Status

Tickets: [E19-tickets.md](E19-tickets.md) · Overview: [STATUS.md](STATUS.md)

Last updated: **2026-12-11** · **5 of 5 done**

| Ticket  | Title                                                 | Status | Notes     |
| ------- | ----------------------------------------------------- | ------ | --------- |
| E19-T01 | Record AD-01 in the source docs                       | ✅     | Docs only |
| E19-T02 | Swap the Vite toolchain for Next.js, SPA mounted      | ✅     | See §1    |
| E19-T03 | Replace React Router with the App Router              | ✅     | See §1    |
| E19-T04 | Per-route metadata, sitemap, and robots at build time | ✅     | See §1    |
| E19-T05 | Visible without JavaScript, and the last of Vite      | ✅     | See §1    |

## 1. Notes

**T02.** The SPA runs unchanged inside one client-only catch-all route; `out/` has one
HTML file per known path, and an unknown path is a real 404 under `yarn preview`.

- **The inline-stylesheet plugin is gone, not ported.** It existed because the SPA
  fetched its HTML once and navigated client-side, which made re-sending the CSS with
  each HTML response free. A multi-page export is the case its own comment called the
  wrong trade: the stylesheet is now a cached file shared by every route.
- `yarn typecheck` is now `next typegen && tsc --noEmit`. `next-env.d.ts` is generated
  and git-ignored, so the type check generates it first.
- `yarn preview` serves `out/` through `yarn dlx serve`, which adds no dependency.

**T03.** Every route is its own prerendered file; `out/projects/<slug>.html` exists for
all seven projects and carries that project's `h1`, title, and canonical. Verified in
headless Chrome against `out/`:

- Anchor click on `/` scrolls and focuses the section `h2`, lights the nav item, and
  pushes one history entry; Back returns to the previous section.
- Contact from `/resume` lands on `/#contact` with focus on its heading; Back returns to
  `/resume` with focus on its `h1`, then forward again.
- Cold load of `/#contact` focuses the heading. Route change focuses the new `h1`.
- Mobile sheet: Escape, outside click, item click (same page and cross-route), and
  crossing `lg` all close it; a same-page item click focuses the section, not the
  hamburger. Theme toggle persists across a reload. No console errors or hydration
  warnings.

**One defect of its own, fixed before commit:** a same-page anchor in the mobile sheet
focused the section during the click, then the sheet's focus trap restored focus to the
hamburger as it unmounted. Same-page focus is deferred a frame, as the SPA's was.

**Pre-existing, not fixed here:** open the sheet, widen past `lg`, narrow again, and the
sheet is open again. `openedOnPath` is derived away while desktop but never cleared.
Same on the SPA build; belongs to an E07 amendment ticket.

**Fixed in passing:** `useTheme` wrote the theme to localStorage on mount, so every
first visit stored a preference and switched off OS-following before the visitor chose
anything. It now persists only on an explicit toggle.

The project slug gate now runs in `generateStaticParams`, so a bad slug fails
`yarn build` — the build-time check E15-T07 had to withdraw.

**T04.** Each indexable route's HTML carries its own `og:title`, `og:url`,
`twitter:title`, and canonical, plus the shared 1200×630 image, all absolute. `/writing`
and `404.html` carry `noindex, nofollow` and no canonical. `out/sitemap.xml` lists the
same seven URLs the hand-kept file did, generated from `PROJECTS`. `404.html` also has
Next's own `noindex` tag beside ours — harmless, and not removable.

**T05.** With JavaScript disabled, Chrome shows the hero, every section, and the
contact copy at full opacity; with it enabled, the ten below-the-fold reveals still start
hidden and animate in. Stale comments that described Vite, `index.html`, `dist/`, or the
SPA fallback were rewritten against the export.

## 2. Open — handed to E17

**The initial route is over budget.** Home ships **237 KB** of JavaScript gzipped across
11 chunks, against the ~200 KB target (`AGENTS.md` §9); the SPA's entry was ~158 KB
after E15. Most of the difference is the framework runtime (React DOM plus Next's client
router) replacing React Router, which is a fixed cost of AD-01. Leads for E17: measure
with `next experimental-analyze`; move client boundaries lower (the home sections are
client components wholesale for one `m.div` each); check whether `tailwind-merge` and
the contact form need to be in the first-load chunks. CSS is 7 KB gzipped, now a cached
file rather than inlined.

**LCP waits for hydration on `/`.** The hero is prerendered at Motion's hidden state
(decision 6), so its first visible paint is after JavaScript runs — no worse than the
SPA, which painted nothing before JavaScript, but no better. If E17's Lighthouse run
misses the LCP target, the fix is a CSS entrance for the hero, which needs no
JavaScript to finish.

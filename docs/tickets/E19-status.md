# E19 — Next.js Static Export · Status

Tickets: [E19-tickets.md](E19-tickets.md) · Overview: [STATUS.md](STATUS.md)

Last updated: **2026-12-11**

| Ticket  | Title                                                 | Status | Notes     |
| ------- | ----------------------------------------------------- | ------ | --------- |
| E19-T01 | Record AD-01 in the source docs                       | ✅     | Docs only |
| E19-T02 | Swap the Vite toolchain for Next.js, SPA mounted      | ✅     | See §1    |
| E19-T03 | Replace React Router with the App Router              | ⬜     |           |
| E19-T04 | Per-route metadata, sitemap, and robots at build time | ⬜     |           |
| E19-T05 | Visible without JavaScript, and the last of Vite      | ⬜     |           |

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

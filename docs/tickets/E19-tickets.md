# E19 — Next.js Static Export

Implementation tickets for `docs/5-epic-list.md` E19. One ticket, one commit.

The **Global Definition of Done** in `5-epic-list.md` applies to every ticket here and is
not repeated in any of them.

Decided as **AD-01** (`2-architecture.md` §1–§2): Next.js App Router, `output: 'export'`,
no server at runtime. E19 is a platform change, not a redesign. **Nothing a visitor sees
should change**, except that every route now arrives as finished HTML with its own
metadata.

---

## Decisions taken before writing these tickets

| #   | Question                                                                                                  | Decision                                                                                                                                                                                                                                                                                                                                                                |
| --- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | One big-bang commit, or a sequence that stays green?                                                      | **A sequence.** T02 mounts the existing SPA inside Next through one client-only catch-all route — the incremental path Next's own "migrating from Vite" guide documents — so the toolchain swap and the routing swap are separate commits, each of which builds and runs                                                                                                |
| 2   | `src/pages/` collides with Next's Pages Router directory                                                  | **Renamed to `src/views/`.** Next treats any `src/pages/` as Pages Router routes and fails the build on named exports                                                                                                                                                                                                                                                   |
| 3   | `next/image`                                                                                              | **Not used.** A static export cannot run the optimiser (`images.unoptimized`), and `yarn images` already produces sized WebP with `srcset`. Static imports now resolve to `StaticImageData`, so the data layer reads `.src`                                                                                                                                             |
| 4   | URL shape                                                                                                 | **No trailing slash** (`trailingSlash: false`, the default). Every existing canonical and sitemap URL keeps its exact form; the export writes `projects/x.html`, which static hosts serve at `/projects/x`                                                                                                                                                              |
| 5   | Hash navigation — Next's router exposes no hash, and same-route `<Link href="/#x">` fires no `hashchange` | **`AnchorLink`: a native `<a href="#x">` on the home route, `next/link` to `/#x` elsewhere.** Same-document fragment navigation is the browser's, so `hashchange` fires and `useLocationHash` (a `useSyncExternalStore` over `hashchange`/`popstate`) sees it. Off home it is a real route change, which the pathname already signals                                   |
| 6   | Motion's `initial="hidden"` is prerendered as inline `opacity: 0`                                         | **Kept, with a no-JavaScript escape.** The entrance animations are part of the closed inventory in `4-interaction-design.md` §8. A `<noscript>` rule forces revealed elements visible, so the HTML is readable without scripts. The LCP cost of waiting for hydration is E17's to measure — it is no worse than the SPA, which painted nothing at all before JavaScript |

---

### E19-T01 — Record AD-01 in the source docs

**Commit:** `docs: decide on a Next.js static export over the Vite SPA`

- Modify: `AGENTS.md` §2, §3, §5, §8, §11 · `docs/2-architecture.md` §1, §2, §3, §7, §10 ·
  `docs/5-epic-list.md` (E19, dependency graph, E18's SPA fallback withdrawn) · this file,
  `E19-status.md`, `README.md`, `STATUS.md`.

**Acceptance**

- `grep -n "createBrowserRouter" AGENTS.md` returns nothing.
- `2-architecture.md` §2 states why prerendering beat both the SPA and per-request SSR.
- `yarn format:check` passes.

### E19-T02 — Swap the Vite toolchain for Next.js, SPA mounted unchanged

**Commit:** `build: replace Vite with a Next.js static export`

- Remove: `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `vite.config.ts`,
  `index.html`, `src/main.tsx`, `tsconfig.node.json`.
- Add: `next`, `@tailwindcss/postcss`, `@next/eslint-plugin-next`; `next.config.ts`,
  `postcss.config.mjs`, `src/app/layout.tsx` (the old `index.html` — theme script and the
  static metadata), `src/app/[[...slug]]/page.tsx` mounting `App` client-only.
- Rename `src/pages/` → `src/views/` (decision 2). `import.meta.env.DEV` →
  `process.env.NODE_ENV`. Image data reads `.src` (decision 3).

**Acceptance**

- `yarn dev` serves every route; `yarn build` writes `out/`.
- All four gates pass.
- `grep -rn "vite" src/ package.json` returns nothing.

### E19-T03 — Replace React Router with the App Router

**Commit:** `refactor(routing): move every route onto the App Router`

- Route files: `src/app/page.tsx`, `projects/[slug]/page.tsx`, `resume/page.tsx`,
  `writing/page.tsx`, `writing/[slug]/page.tsx`, `not-found.tsx`, `error.tsx`.
- `RootLayout` becomes the shell inside `app/layout.tsx`; `PageTransition` keys on
  `usePathname()`; `Link`/`NavLink` become `next/link` plus an active check;
  `AnchorLink` and `useLocationHash` per decision 5.
- Remove: `react-router-dom`, `src/app/router.tsx`, `src/app/App.tsx`,
  `RouteErrorBoundary`, the catch-all route.

**Acceptance**

- `out/projects/<slug>.html` exists for every project, and contains that project's `h1`.
- Every E07 behaviour holds: anchor scroll + focus on `/`, cross-route anchors from
  `/resume`, cold load of `/#contact`, scroll spy, route-change focus to the `h1`, all
  five mobile-sheet close triggers.
- An unknown slug and an unknown path both render the 404 view.

### E19-T04 — Per-route metadata, sitemap, and robots at build time

**Commit:** `feat(seo): prerender each route's metadata and generate the sitemap`

- `metadataBase` from `SITE_URL`; site defaults in the root layout; each route exports
  `metadata` or `generateMetadata` built from `src/data/metadata.ts`.
- `src/app/sitemap.ts` and `src/app/robots.ts`, `force-static`, generated from
  `PROJECTS` — replacing the hand-kept `public/sitemap.xml` and `public/robots.txt`.
- Remove: `useDocumentMetadata`, `src/lib/metadata.ts`.

**Acceptance**

- Each HTML file in `out/` carries its own `<title>`, description, canonical, and
  `og:title`/`og:url`, with absolute URLs.
- The 404 and an empty `/writing` carry `noindex, nofollow`; nothing else does.
- `out/sitemap.xml` lists the same URLs the hand-kept file did.

### E19-T05 — Visible without JavaScript, and the last of Vite

**Commit:** `fix(motion): keep prerendered content visible before hydration`

- A `<noscript>` style in the root layout that forces Motion's hidden state visible.
- Remove leftover Vite references in comments and docs.

**Acceptance**

- Chrome with JavaScript disabled shows the hero, projects, and contact text on `/`.
- `grep -rni "vite" src/ docs/2-architecture.md` returns nothing current.

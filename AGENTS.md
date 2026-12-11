# AGENTS.md — Personal Portfolio Project

This file governs how any AI coding agent (Codex CLI) works in this repository.
Treat it as a binding contract, not a suggestion. If a request conflicts with
this file, follow this file and flag the conflict instead of silently picking one.

---

## 1. Project Identity

- **What this is**: A personal portfolio site — the single highest-leverage
  artifact in a job search. Every commit should read like it was reviewed by
  a staff engineer before merge.
- **Audience**: Hiring managers, recruiters, and engineers doing a 90-second
  scan before deciding whether to read further. Performance, polish, and
  clarity matter more than feature count.
- **Non-goals**: No CMS, no backend, no over-engineering. This is a static,
  content-driven site — the engineering rigor is in the _code quality_, not
  in unnecessary infrastructure.

---

## 2. Tech Stack (locked — do not swap without explicit instruction)

| Layer             | Choice                                                          | Notes                                                                                                                                                                               |
| ----------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language          | TypeScript (strict mode)                                        | No `any` unless justified with a comment                                                                                                                                            |
| UI                | React 18+ (function components + hooks only)                    | No class components                                                                                                                                                                 |
| Framework         | Next.js (App Router), **static export only**                    | `output: 'export'` — every route is prerendered to HTML at build time. No server at runtime: no SSR, Server Actions, middleware, ISR, or route handlers that are not `force-static` |
| Routing           | Next.js App Router                                              | File-based routes in `src/app/`; dynamic segments list every param in `generateStaticParams` with `dynamicParams = false`                                                           |
| Styling           | Tailwind CSS v4 (CSS-first config)                              | No CSS-in-JS, no separate `.css` files except `index.css` for the Tailwind import, design tokens, and the `@theme` mapping. No `tailwind.config.ts`                                 |
| Content           | Markdown files in `content/writing/` (blog posts)               | Rendered to HTML at build time; frontmatter validated, a bad field fails the build. No MDX                                                                                          |
| Animation         | **Motion (formerly Framer Motion)** — `motion/react`            | See §6                                                                                                                                                                              |
| Build tool        | Next.js (`next build`, Turbopack)                               | Output is the static `out/` folder; any static host serves it                                                                                                                       |
| Package manager   | yarn                                                            | Never mix lockfiles                                                                                                                                                                 |
| Linting           | ESLint (typescript-eslint, react-hooks, jsx-a11y)               |                                                                                                                                                                                     |
| Formatting        | Prettier (with `prettier-plugin-tailwindcss` for class sorting) |                                                                                                                                                                                     |
| Deployment target | Any static host (Cloudflare planned)                            | Serves `out/` as plain files                                                                                                                                                        |

Do not add GSAP, React Spring, Lottie, or AOS unless a specific effect is
impossible in Motion and the user explicitly approves the addition.

---

## 3. Architecture & Folder Structure

```
content/
  writing/              # Blog posts: <slug>.md, Markdown + frontmatter (E14)
src/
  app/                  # Next.js routes: layout.tsx, page.tsx, one folder per route,
                        # not-found.tsx, error.tsx, sitemap.ts, robots.ts. Route files
                        # stay thin — they export metadata/params and render a view
  views/                # One component per route, composed from sections/ui (the
                        # old pages/ — renamed because Next reserves src/pages/)
  components/
    ui/                 # Dumb, reusable, no business logic (Button, Card, Badge)
    layout/             # Header, Footer, Nav, PageWrapper
    sections/           # Home page sections (Hero, About, Projects, Contact)
  data/                 # Static content: projects.ts, experience.ts, skills.ts
  hooks/                # Custom hooks (useScrollDirection, useMediaQuery, etc.)
  lib/                  # Pure utility functions, no React
  types/                # Shared TS types/interfaces
  constants/            # Store all the constants. Constants must be with capital letter snake case
  assets/               # Images, icons, fonts
  styles/
    index.css           # Tailwind directives + CSS custom properties (design tokens)
```

**Rules:**

- No component file should exceed ~200 lines.
- `components/ui/` components must be prop-driven and content-agnostic —
  zero hardcoded copy, zero knowledge of routes.
- Page-level data (project list, work history, skills) lives in `data/*.ts`
  as typed constants — never hardcoded inline in JSX. This makes the content
  editable without touching component logic.
- One component per file. File name matches the default export.

---

## 4. TypeScript Standards

- `strict: true` in `tsconfig.json`. No exceptions.
- Explicit return types on all exported functions and components.
- Props always typed via `interface`, not inline object types, for anything
  reused more than once:
  ```tsx
  interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    href?: string;
  }
  ```
- Do not use `React.FC` or `React.FunctionComponent`.
- Use Arrow function for components.
- Destructure props directly in the function parameters with default values where appropriate.
- Discriminated unions over optional-prop soup when a component has
  meaningfully different states.
- Never use `any`. Use `unknown` + narrowing, or a proper generic.

---

## 5. React Component Design Rules (code-review-level discipline)

These are the rules a tech lead actually blocks a PR over — not style
preferences, but things that cause bugs, re-renders, or maintenance debt.

### Component structure

- **One reason to change per component.** If a component fetches data,
  computes derived state, _and_ renders complex markup, split it: a
  container (logic) + a presentational component (markup only).
- **Props over context, until context is proven necessary.** Don't reach for
  `useContext` for things that can be passed down 1–2 levels. Reserve
  context for genuinely cross-cutting concerns (theme, auth).
- **No prop drilling past 2 levels** as an excuse to overuse context either —
  prefer composition (`children`, render props) to thread UI through layers
  instead of passing the same prop through 4 components untouched.
- **Composition over configuration.** Prefer `<Card><CardHeader />
<CardBody /></Card>` over a single `<Card variant="withHeader"
headerText="..." />` mega-prop component once a component grows past 4–5
  optional props.
- **Derive, don't duplicate.** If a value can be computed from existing
  props/state in one line, compute it inline or via `useMemo` — don't store
  it in a second `useState`. Duplicated state is a top source of stale-UI
  bugs.

### Hooks discipline

- Custom hooks encapsulate _behavior_, not just "reused `useEffect`." A
  custom hook should have a clear single responsibility and a name that
  states what it returns (`useScrollDirection`, not `useScrollStuff`).
- Every `useEffect` must have a complete, honest dependency array — no
  `// eslint-disable-line react-hooks/exhaustive-deps` unless there's a
  comment directly above explaining exactly why it's safe.
- Every `useEffect` that subscribes to something (event listener,
  `IntersectionObserver`, timer) must return a cleanup function. No
  exceptions — this is a leak, not a style choice.
- Don't use `useEffect` to derive state from props — compute during render
  instead. `useEffect` is for synchronizing with something _outside_ React
  (DOM APIs, subscriptions), not for calculating values.
- `useMemo`/`useCallback` are used deliberately, not reflexively — only when
  (a) passing a callback to a memoized child, (b) the computation is
  genuinely expensive, or (c) it's a dependency of another hook. Wrapping
  every function in `useCallback` "just in case" is noise a lead will flag.

### Rendering & keys

- List rendering always uses a stable, unique `key` — never array index,
  unless the list is provably static and never reordered/filtered.
- No inline object/array/function literals passed as props to components
  wrapped in `React.memo` — it defeats the memoization silently. Hoist or
  memoize the value first.
- Conditional rendering uses early returns or ternaries for clarity — avoid
  nested ternaries beyond one level; extract to a small helper or if/else
  instead.

### Error & edge-case handling

- Wrap the app (or at minimum, each route) in an **Error Boundary** — in Next,
  `src/app/error.tsx`. A
  portfolio that white-screens on an unhandled error in front of a recruiter
  is the worst possible failure mode.
- Every component that renders a list or optional data handles the
  empty/undefined case explicitly — no assuming data is always present.
- Async operations (if any — e.g. a contact form submission) have explicit
  loading, error, and success states. No silent failures.

### Naming & imports

- PascalCase for components and their files (`ProjectCard.tsx`), camelCase
  for hooks/utils (`useScrollDirection.ts`, `formatDate.ts`).
- Absolute imports via a `@/` path alias (configured in `tsconfig.json`, which
  Next reads directly) instead of long relative `../../../` chains.
- Routes: src/app/api/[epic-name]/
- Components: src/components/[epic-name]/
- Hooks: src/hooks/useFeature.ts — camelCase, file name matches the exported hook
  (`useTheme.ts`, `useActiveSection.ts`). Hooks are the one exception to the
  kebab-case file convention used by services and types below.
- Services: src/services/[epic-name].service.ts
- Types: src/types/[epic-name].types.ts
- Import order enforced by ESLint (`eslint-plugin-import` or `simple-import-sort`):
  external packages → internal aliases → relative imports → styles.

---

## 6. Styling Conventions (Tailwind)

- Design tokens (colors, font sizes, spacing scale) are defined once in
  `src/styles/index.css` — CSS custom properties on `:root`/`.dark`, exposed to
  Tailwind through an `@theme inline` block (Tailwind v4 CSS-first config).
  Never use arbitrary values (`text-[17px]`, `bg-[#1a1a1a]`) unless there is
  truly no token that fits.
- Class order is enforced by `prettier-plugin-tailwindcss` — don't hand-order
  classes, let the formatter do it.
- Use `clsx` (or `cn` utility wrapping `clsx` + `tailwind-merge`) for
  conditional classes — never string concatenation.
- Dark mode: class-based from day one, declared with
  `@custom-variant dark (&:where(.dark, .dark *));` in `index.css`, even if only
  one theme ships initially. It's a near-zero-cost signal of engineering care.
- Responsive-first: write mobile styles unprefixed, then layer `sm:` `md:`
  `lg:` `xl:`.
- No inline `style={}` props except for values genuinely computed at runtime
  (e.g. a dynamic transform from a hook).

---

## 7. Animation Guidelines (Motion)

- Respect `prefers-reduced-motion`. Wrap animation config in a check (Motion
  supports this via `useReducedMotion()`) — this is a real accessibility
  requirement, not optional polish.
- Page transitions: the incoming page animates opacity + a small y-offset
  (8–16px), under 300ms. Enter only — under the App Router an exit animation
  would fade out the new page's content (E19 decision 7).
- Scroll reveals: use `whileInView` with `viewport={{ once: true }}` so
  elements don't re-animate on every scroll pass — re-triggering reads as
  unpolished.
- Stagger children (project cards, skill badges) via `staggerChildren` in a
  parent `variants` object rather than manually delaying each child.
- Never animate `width`/`height`/`top`/`left` — animate `transform` and
  `opacity` only, for GPU-accelerated 60fps animation.
- Every animation needs a purpose (draw attention, indicate state change,
  guide the eye). If you can't articulate why an element animates, cut it.

---

## 8. Routing (Next.js App Router, static export)

- Route config is the file tree under `src/app/`. A route file exports its
  `metadata` / `generateMetadata` and, for dynamic segments,
  `generateStaticParams` with `export const dynamicParams = false`, then renders
  one view from `src/views/`.
- Every route must be prerenderable. Nothing may need a server at request time —
  if a feature needs one, it is a stack change and needs explicit approval.
- Server Components by default; `'use client'` only on components that use
  state, effects, browser APIs, or Motion. Push the boundary as far down the
  tree as it will go.
- Internal links use `next/link`. Never a router-less `<a>` for an internal
  route. Internal links go through `AppLink`, which also handles same-page
  `#section` anchors.
- Per-route code splitting is automatic; no hand-written `lazy()` routes.
- `not-found.tsx` is required. No dead ends.

---

## 9. Performance Budget

- Lighthouse Performance score target: **95+** on mobile.
- Images: use modern formats (WebP/AVIF), explicit `width`/`height` to avoid
  layout shift, and lazy-load below-the-fold images (`loading="lazy"`).
- Fonts: self-host or use `font-display: swap`; subset if using a large
  variable font.
- No unused dependencies. Before adding any npm package, ask: "does Tailwind
  or Motion already solve this?"
- Total JS bundle (gzipped) target: keep under ~200KB for the initial route.

---

## 10. Accessibility (non-negotiable)

- Semantic HTML first — `<nav>`, `<main>`, `<section>`, `<article>`, headings
  in logical order (one `<h1>` per page).
- All interactive elements keyboard-navigable and focus-visible (Tailwind's
  `focus-visible:` variant, not `focus:`).
- All images have meaningful `alt` text (or `alt=""` if purely decorative).
- Color contrast meets WCAG AA minimum.
- `jsx-a11y` ESLint plugin errors are treated as build-breaking, not warnings.

---

## 11. Code Quality Gates (must pass before considering a task done)

1. `yarn typecheck` — zero type errors.
2. `eslint .` — zero errors, warnings should be justified or fixed.
3. `prettier --check .` — fully formatted.
4. Manual check: no `console.log` left in committed code.
5. Manual check: no commented-out dead code blocks.

If the agent cannot run these (e.g. sandboxed), it should still write code
that would obviously pass them, and say so explicitly rather than assuming.

---

## 12. Git & Commit Conventions

- Conventional Commits format: `feat:`, `fix:`, `refactor:`, `chore:`,
  `style:`, `docs:`, `perf:`.
- Small, atomic commits over large sweeping ones — one logical change per
  commit.

---

## 13. Working Agreement for the Agent

- **Plan before large changes.** For anything touching more than 2–3 files,
  state a short plan first (files to touch, approach) before writing code.
- **Don't invent content.** Project descriptions, work history, bio copy, and
  blog posts come from the user, `data/*.ts`, or `content/` — never fabricate
  achievements, metrics, company names, or posts.
- **Prefer editing over adding.** Before creating a new component/util,
  check if an existing one can be extended.
- **No silent scope creep.** If a task implies adding a new dependency,
  changing the folder structure, or deviating from this file, say so
  explicitly and ask, rather than doing it quietly.
- **Explain non-obvious decisions** in a short code comment, not in a
  separate essay — the code should be self-documenting where possible.
- **Ask when ambiguous**, but only when the ambiguity would meaningfully
  change the output — don't stall on things with an obvious sensible default.

---

## 14. Definition of Done (per feature/section)

A section (e.g. "Hero", "Projects grid") is done when:

- [ ] Responsive from 320px to 1920px, no horizontal scroll, no overlap.
- [ ] Keyboard navigable and screen-reader sane.
- [ ] Animates in on scroll/mount per §6, respects reduced motion.
- [ ] Typed with no `any`, no ESLint errors.
- [ ] Content pulled from `data/`, not hardcoded.
- [ ] Visually consistent with the design tokens in `src/styles/index.css`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

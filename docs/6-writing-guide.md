# Writing Guide

How to write, publish, and cross-post a blog post on this site. The machinery is E14
(`docs/tickets/E14-tickets.md`); this is the part you use.

```
1-prd.md … 5-epic-list.md   How the site is built
6-writing-guide.md          How to write for it                      ← this file
templates/post.md           Copy this to start a post
```

---

## 1. The short version

1. Copy `docs/templates/post.md` to `content/writing/<slug>.md`. The filename is the URL:
   `content/writing/config-driven-validation.md` → `/writing/config-driven-validation`.
2. Write it with `yarn dev` open; drafts show there.
3. Set `draft: false` and today's `date`, merge to `main`. The deploy publishes it.
4. Two or three days later, `yarn export-post <slug>` and paste the copies into DEV and
   Hashnode. Both point back here as the original.

The first published post also turns on the nav's Blog item, makes `/writing` indexable,
and adds the blog to the sitemap and the RSS feed. Nothing to switch by hand.

## 2. Frontmatter

| Field     | Required | Rule                                                                     |
| --------- | -------- | ------------------------------------------------------------------------ |
| `title`   | yes      | Up to 90 characters; aim for under 70 so search results do not cut it    |
| `summary` | yes      | Up to 160 characters. The meta description and the line on `/writing`    |
| `date`    | yes      | `YYYY-MM-DD`, the publish date                                           |
| `updated` | no       | `YYYY-MM-DD`, not before `date`. Set it for a meaningful revision        |
| `tags`    | no       | Up to 4, lowercase, letters/digits/hyphens. Prefer tags DEV already uses |
| `draft`   | no       | `true` keeps it off the live site. Defaults to `false`                   |
| `cover`   | no       | Root path, e.g. `/writing/<slug>/cover.png`. Used as DEV's cover image   |

A wrong or unknown field **fails the build** with the file and field named — `sumary:` is
caught, not silently published without a description.

## 3. Drafts and previews

- `draft: true` posts render under `yarn dev`, marked Draft.
- A host's preview build shows them when built with `SHOW_DRAFTS=true`. Even then a draft
  is `noindex` and never in the sitemap or the feed.
- A production build without `SHOW_DRAFTS` never contains a draft.
- Files starting with `_` (e.g. `_ideas.md`) are ignored entirely — a good place for notes.

## 4. Markdown that works here

Plain Markdown only — headings, lists, tables, links, images, quotes, fenced code. **No
JSX and no raw HTML**: raw HTML is dropped by the build, and plain Markdown is what pastes
cleanly into DEV and Hashnode.

- Use `##` and `###` only. The page title is the post's single `h1`.
- Fence code with a language: ` ```ts `. It is highlighted at build time in both themes.
- Images go in `public/writing/<slug>/` and are referenced by root path:
  `![What the diagram shows](/writing/<slug>/diagram.png)`. Width and height are read
  from the file at build time, and a missing image fails the build. PNG for diagrams,
  WebP or JPEG for screenshots, each under about 300 KB (`yarn images` can shrink them).
- Every image gets alt text that says what it shows.
- Every heading becomes a link to itself, so a section can be shared.

## 5. What to write

Problems you have actually solved, one per post, with real code and an honest trade-off.
That shows how you think, which is what a recruiter or a hiring manager is checking.

| Type            | Shape                                      | Example from your work                         |
| --------------- | ------------------------------------------ | ---------------------------------------------- |
| Build log       | Problem → approach → code → result         | A config-driven React form validation engine   |
| Deep dive       | One concept from first principles          | How OIDC and Keycloak fit together             |
| Lessons learned | What went wrong and what changed           | Generating PDFs with Puppeteer in Node         |
| Comparison      | Options measured against the same criteria | A dependency-free table framework vs a library |
| Career story    | Your path, with specifics                  | From leather engineering to software           |

**Structure of a technical post**

- **Title:** specific and searchable. "Config-driven form validation in React" beats "My
  validation journey".
- **Hook** (2–4 sentences): the problem, why it matters, what the reader leaves with.
- **Context:** constraints only — stack, scale, what could not change.
- **Approach:** the idea before the code. A diagram helps here.
- **Implementation:** small, runnable snippets; explain the why between them.
- **Results and trade-offs:** what improved, what it cost, what you would do differently.
- **Takeaways:** three points a reader can apply.

**Style:** first person, active voice, concrete numbers only where you have real ones.
800–1,800 words; past that, split it into a series. One post every two weeks is
sustainable next to full-time work — ten solid posts beat thirty thin ones.

**Workflow:** keep a running `content/writing/_ideas.md` (ignored by the build) and add a
line whenever something takes over an hour to figure out. Branch per post
(`git switch -c post/<slug>`), outline the headings first, draft without editing, then cut
20–30% the next day and read it aloud once.

## 6. Work you cannot fully show

Write about your role, the problem, the architecture pattern, and the outcome — never the
client's code or internal details. As a staff-augmentation engineer you are usually bound
by both your employer's and the client's confidentiality terms. Get a written OK from your
manager before naming a client.

| Safe to share                                                      | Leave out                                    |
| ------------------------------------------------------------------ | -------------------------------------------- |
| The problem in general terms ("telecom deal comparison")           | The client's name, unless approved           |
| Your role and what you owned                                       | Source code, repo names, internal URLs       |
| Architecture patterns, in diagrams you redraw                      | Screenshots of the real product or real data |
| The stack                                                          | Business metrics, pricing, customer names    |
| Trade-offs and lessons                                             | Anything under NDA or from internal docs     |
| Results phrased qualitatively, or numbers you are cleared to share | Colleagues' names without consent            |

To show the work without the code: rebuild the core idea as a small open-source demo and
link it, draw your own diagram with neutral names, and use made-up data in screenshots.
For public-sector work, the system may be public, but its code and internal processes are
not — the same rules apply.

## 7. Before you publish

- [ ] Title under 70 characters, summary under 160
- [ ] 1–4 tags, lowercase, matching tags DEV and Hashnode already use
- [ ] Every snippet runs; every link works
- [ ] Images load under `yarn dev` and have real alt text
- [ ] Nothing confidential (§6)
- [ ] `draft: false` and today's `date`
- [ ] `yarn build` passes
- [ ] After deploy: open the URL, and paste it into LinkedIn's Post Inspector to check the
      preview card shows the post's own title and image

## 8. Cross-posting to DEV and Hashnode

Wait two or three days after the post is live, so search engines index your copy first.
Every copy names this site as the original, so the copies bring readers without
competing with it in search.

```
yarn export-post <slug>
```

writes `export/<slug>.dev.md` and `export/<slug>.hashnode.md` (git-ignored). Root-relative
links and images become absolute on the site's domain; code blocks are untouched. A draft
is refused.

**DEV**

1. Create Post, and paste all of `<slug>.dev.md`, frontmatter included. DEV reads the
   title, tags, `canonical_url`, and cover from it.
2. Preview, then switch `published: false` to `true` or click Publish.

**Hashnode**

1. Paste `<slug>.hashnode.md` as the body; type the title and set the cover in their own
   fields.
2. In the post settings, set the original article URL ("Originally published at") to the
   canonical the script printed.
3. Add the same tags and publish.

**After publishing**, view each copy's page source and check `<link rel="canonical">`
points at this site. In Google Search Console, this site's URL should be the indexed one.
Share on LinkedIn with a three-line summary and the link to **this site**, not the copy.

Later, both platforms can import automatically from `/rss.xml`, and both have APIs (DEV's
`POST /api/articles` with `canonical_url`; Hashnode's `publishPost` with
`originalArticleURL`) that accept the same exported Markdown.

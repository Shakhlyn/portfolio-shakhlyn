export interface CurrentProjectType {
  /** Slug of the project in `PROJECTS`, which supplies the title. */
  slug: string;
  /** The author's part in it: a sentence or two naming the actual work. */
  role: string;
  /** Human-readable range of the author's own work on it. */
  dateRange: string;
}

export interface CurrentRoleType {
  role: string;
  /**
   * The **employer**. Not the client — see `client`. Keeping the two apart is
   * the reason this is not a single "organisation" field: collapsing them
   * either drops the client the work happened at, or implies the client
   * employs the author (docs/tickets/RV-tickets.md § RV-T01).
   */
  company: string;
  /** The most recent, finished **placement** — the client team the author was embedded with. */
  client: string;
  /**
   * Human-readable range at the **employer**, e.g. "Jan 2024 — Present".
   *
   * Separate from `yannaClientDateRange` because the two genuinely differ: employment
   * starts before the placement does, and rendering one range against both
   * organisations either backdates the placement or truncates the tenure.
   */
  companyDateRange: string;
  /** Human-readable range at the **placement**. Starts on or after `companyDateRange`. */
  yannaClientDateRange: string;
  /** What the placement was, in the past tense. */
  clientSummary: string;
  /**
   * One present-tense line that introduces the project list
   * (docs/3-style-preference.md §6.3).
   */
  summary: string;
  /** Stack in active use, rendered as badges. */
  stack: string[];
  /** The one sentence naming the roles being targeted. Rendered with an accent rule. */
  availability: string;
  /**
   * The projects **in progress now**, resolved against `PROJECTS` at render.
   *
   * Not "the professional projects": naming finished work under a present-tense
   * heading would file it as ongoing. Deriving this from `category` would do
   * exactly that, which is why it is an explicit list.
   */
  projects: readonly CurrentProjectType[];
}

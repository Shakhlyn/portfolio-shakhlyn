import type { CurrentRoleType } from '@/types/current-role.types';

/**
 * The page's one present-tense block (docs/3-style-preference.md §6.3). It
 * answers where the author is now and whether they are available — not what
 * they have built, which is what Projects is for.
 *
 * **Everything here is author-confirmed.** The outlet count comes from
 * `docs/showcase/`. The four
 * invented-figure placeholders that used to live in this file were deleted with
 * the scope bullets that held them (RV-T01), and none was replaced: every claim
 * they made is already made, with real detail, by `projects.ts`.
 *
 * The marker string itself is deliberately not written above — `grep -rn` for it
 * across `src/` is the E18 deploy gate, and a mention in a comment would report
 * this file as still carrying one.
 *
 * `company` is the employer and `client` is the last placement. They are two
 * facts: Penta employs the author, and the Yaana placement ended in September
 * 2026, so it is written in the past tense under its own dates.
 */
export const CURRENT_ROLE: CurrentRoleType = {
  role: 'Software Engineer',
  company: 'Penta Global Limited',
  client: 'Yaana Solutions',
  companyDateRange: 'Mar 2024 — Present',
  yannaClientDateRange: 'Oct 2024 — Sept 2026',
  clientSummary:
    'Worked inside the telecom product team with engineers, technical leads, BAs, product managers, UX designers, and QA across Asia, Europe, and North America. I built and owned two large modules, and fixed bugs across others I inherited.',
  summary: 'I have been working on two projects, mainly on the backend:',
  stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
  availability:
    'I am looking for full-stack engineering roles where I can own features end to end and work close to the people deciding what gets built.',
  /**
   * Work in progress now. Finished projects are deliberately absent: naming
   * them under "Currently" would present completed work as ongoing.
   */
  projects: [
    {
      slug: 'avn-news-scraper',
      role: 'Sole developer of an async pipeline that scans 211 news outlets daily, classifies human-rights reports, and serves them to reviewers through a REST API.',
      dateRange: 'Oct 2026 — Present',
    },
    {
      slug: 'hajj-umrah-platform',
      role: 'Backend developer on a multi-tenant platform. I own features end to end: I work out the requirements with stakeholders, then plan, build, and ship new features across the core service, while improving its business logic, security, and performance. I also maintain the government-portal sync and manage the Linux VM that hosts it all.',
      dateRange: 'Oct 2026 — Present',
    },
  ],
};

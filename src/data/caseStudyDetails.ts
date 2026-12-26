import type { CaseStudyDetailType } from '@/types/case-study.types';

/**
 * Long-form case study content, keyed by project slug.
 *
 * Kept out of `projects.ts` because client components on the home page import
 * that file, and this copy would ship in their JavaScript. Only the case study
 * route reads this one, on the server.
 *
 * Condensed from the author's write-ups in `docs/showcase/`. Every figure comes
 * from there. The semantic-grouping section of the AVN write-up is a draft for
 * work that is not built yet, so it is deliberately absent.
 */
const CASE_STUDY_DETAILS: Readonly<Partial<Record<string, CaseStudyDetailType>>> = {
  'avn-news-scraper': {
    timeline: 'October 2026 – present',
    metrics: [
      { value: '211', label: 'outlets scanned' },
      { value: '8', label: 'categories tracked' },
      { value: '43,000', label: 'downloads in one test run' },
      { value: '270', label: 'automated tests' },
    ],
    steps: [
      {
        title: 'Discover',
        description:
          'Read each outlet’s homepage, main sections, print edition, feeds, and news sitemaps, and merge links found in more than one place.',
      },
      {
        title: 'Filter',
        description:
          'Drop links that are too old, already checked, off-topic, or unrelated to Bangladesh before any download.',
      },
      {
        title: 'Download',
        description:
          'Fetch from many sites in parallel, but send each site only one request at a time.',
      },
      {
        title: 'Extract',
        description:
          'Separate the text, author, and publication date from menus, adverts, and related stories, then check the date again.',
      },
      {
        title: 'Classify',
        description: 'Score the headline and full text against the keyword rules.',
      },
      {
        title: 'Enrich and save',
        description:
          'Detect the likely district, group reports of the same event, and store each match with the terms that triggered it.',
      },
      {
        title: 'Review',
        description:
          'Show reports of one event as a single story, which a reviewer accepts or withdraws.',
      },
    ],
    challenges: [
      {
        title: 'Over 200 websites, no common structure',
        problem:
          'Every outlet organises its site differently. A hand-written scraper for each would be impossible to maintain.',
        solution:
          'I built one generic discovery engine. On every run it reads each homepage, works out the main menu, and follows the top-level sections, then combines those with print editions, feeds, and sitemaps. Adding an outlet usually takes a few lines of configuration and no code.',
      },
      {
        title: 'Finding the real publication date',
        problem:
          'Some sites show today’s date in the header, some repeat one stale date on every page, and others write dates only in Bangla.',
        solution:
          'I built an ordered chain of date sources: structured metadata, then labelled dates near the headline, then the URL, with a library’s guess as the last resort. I tested it on 566 pages from 192 outlets and checked every changed result against the page.',
      },
      {
        title: 'Telling relevant stories from similar ones',
        problem:
          'The Bangla word for “missing” appears in enforced-disappearance reports, but also in many drowning stories.',
        solution:
          'I designed a weighted classifier. Strong terms can trigger a match, weak terms only add to the score, and exclusion terms veto a category. Every result records which terms matched, so its selection can be explained.',
      },
      {
        title: 'Downloads can outpace processing',
        problem:
          'Pages download in parallel, but articles are judged and saved one at a time, so waiting pages could fill the memory.',
        solution:
          'I designed the pipeline around backpressure. 256 workers feed a queue of 128 pages, and when it is full the workers wait. In a full test of about 43,000 downloads, memory stayed flat at about 1.4 GB.',
      },
      {
        title: 'Reading quickly without burdening any site',
        problem:
          'The scraper sends thousands of requests a night, some of them to small local papers.',
        solution:
          'Up to 32 requests run at once overall, but each site gets one at a time with a randomised pause. The scraper follows robots.txt, and leaves a site alone for 12 hours if it refuses repeatedly.',
      },
      {
        title: 'Recovering months or years of past news',
        problem:
          'Homepages show only recent stories, and a historical run can take hours and be interrupted.',
        solution:
          'I built a resumable backfill that reads archive sitemaps for a chosen day, month, or year. For long archives it uses binary search to find the right period; for one outlet it needed 17 of 154 files.',
      },
      {
        title: 'Directing a coding agent safely',
        problem:
          'I used Claude Code as a coding agent, and an agent can bring back an approach that has already failed.',
        solution:
          'I worked from 50+ written tickets with scope and acceptance criteria. Project rules and a decision log give the agent its context, and automated tests plus dry runs on real sites check its work.',
      },
    ],
    limits: [
      'A few sites need a full browser and aren’t supported yet.',
      'Some outlets have no dated archive, so their past news can’t be recovered.',
      'Keyword rules can miss a story that uses unfamiliar wording. I haven’t yet measured how often.',
    ],
  },

  'hajj-umrah-platform': {
    timeline: 'October 2026 – present (project started July 2025)',
    metrics: [
      { value: '2', label: 'backend services I maintain' },
      { value: '~490', label: 'API endpoints, built by the team' },
      { value: '73', label: 'database migrations I wrote' },
      { value: '270+', label: 'write endpoints covered by the audit log' },
    ],
    steps: [
      {
        title: 'Sign in',
        description: 'Sign in to the government portal with the agency’s own login.',
      },
      {
        title: 'Fetch and check',
        description:
          'Read the lists and profiles, and compare them with the portal’s own total. If anything is missing, stop with a clear error and save no partial list.',
      },
      {
        title: 'Match people',
        description:
          'Look for pilgrims staff already added by hand. One match updates the existing record, no match adds a new pilgrim, and several matches are left unchanged and reported to staff.',
      },
      {
        title: 'Refresh',
        description: 'Update details and photos.',
      },
      {
        title: 'Link payments',
        description:
          'Attach payments taken before the pilgrim appeared on the portal, and recalculate their totals.',
      },
    ],
    challenges: [
      {
        title: 'The portal changed and every sync failed',
        problem:
          'After maintenance on the government portal, its login flow and list requests worked differently, and syncs stopped with an error that said nothing useful.',
        solution:
          'I rebuilt the login around the new flow and added retries for a hand-off step that fails intermittently. Every step now checks for what it needs, so a future change produces an error naming the missing piece and the page.',
      },
      {
        title: 'Payments with no pilgrim attached',
        problem:
          'A payment taken early carries only an ID or passport number, so billing could miss it or credit it to more than one person.',
        solution:
          'I put one rule in both services: a payment belongs to a pilgrim only when exactly one matches. After each sync, unlinked payments are matched again.',
      },
      {
        title: 'Never allotting more than was bought',
        problem:
          'A lead agency divides purchased seats and rooms between sub-agencies. Two people doing this at once could promise the same room twice.',
        solution:
          'The purchase row is locked in a PostgreSQL transaction while its remaining capacity is checked, so simultaneous requests are handled in turn.',
      },
      {
        title: 'One system, very different users',
        problem:
          'Agency staff, accountants, vendors, and partner agents all sign in to the same API.',
        solution:
          'I built the role-based access model on top of JWT authentication, with an account check that locks a deactivated user out of the main API at once. Vendor logins can use only an approved list of routes, about 4% of the API, so a new endpoint is closed to them by default.',
      },
      {
        title: 'Tenant isolation for passports and receipts',
        problem: 'The platform stores sensitive documents for many agencies.',
        solution:
          'Downloads require a login and a check on who owns the file, covering 21 database tables in one query. Photos carrying location data are re-encoded to remove it. Compression and uploads run outside the event loop, so one person’s upload doesn’t hold up everyone else.',
      },
      {
        title: 'A portal pilgrims can actually use',
        problem:
          'Many pilgrims won’t manage an account with a password, but the portal shows personal documents.',
        solution:
          'Pilgrims sign in with a six-digit PIN or a one-tap link from the office. Repeated failures are slowed by network address, so someone else’s mistakes don’t lock a pilgrim out.',
      },
    ],
    limits: [
      'The sync depends on a portal we don’t control, so a major redesign still needs a code change.',
      'Ambiguous matches need a person to resolve them.',
      'Both services share one database, so some releases must be made in a set order.',
    ],
  },
};

export const getCaseStudyDetail = (slug: string): CaseStudyDetailType | undefined =>
  CASE_STUDY_DETAILS[slug];

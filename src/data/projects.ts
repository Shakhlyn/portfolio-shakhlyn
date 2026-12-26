import type { ProjectCategory, ProjectType } from '@/types/project.types';

/**
 * Real projects: professional work first, then personal. The two October 2026
 * entries come from the author's write-ups in `docs/showcase/`; the rest from
 * the CV. Longer case study material lives in `caseStudyDetails.ts`.
 *
 * Ordered by relevance to full-stack roles — array order is render order, there
 * is no sort at render time.
 *
 * Link policy: only links that genuinely exist are present. Client work has no
 * public repository or demo, so `githubUrl` and `liveUrl` are omitted rather
 * than pointed at a placeholder — an empty or dead link is worse than no button
 * (docs/2-architecture.md §11). A project carries a `caseStudySlug` only
 * when it has enough material for a case study; without one its row is text.
 *
 * TODO(content): real screenshots. No entry has an `image` yet, so the case
 * study hero renders with no image frame at all — no grey placeholder box
 * ships (docs/3-style-preference.md §6.4).
 *
 * **Outcome figures marked `TODO(content): INVENTED FIGURE` are development
 * placeholders**, added so the rows read at their intended density. They are
 * not shippable (`1-prd.md` §6, `AGENTS.md` §13). The ~50% / ~95% figures on
 * Deal Summary & Comparison are the exception — those are from the CV and are
 * real, which is why they carry no marker.
 *
 *     grep -rn "INVENTED FIGURE" src/
 *
 * The marker is a hard deploy gate in `5-epic-list.md` E18.
 */
export const PROJECTS: readonly ProjectType[] = [
  {
    id: 'avn-news-scraper',
    slug: 'avn-news-scraper',
    title: 'All Victims & Veterans Network',
    summary:
      'An async news scraper that reads 211 Bangladeshi outlets every day and surfaces reports of human-rights violations for human review.',
    category: 'professional',
    problem:
      'The All Victims & Veterans Network (AVN) documents human-rights violations in Bangladesh. The evidence often appears first in the news, but it is spread across national dailies, TV sites, and more than 160 regional outlets, in Bangla, English, or both. A missed story can mean a missed record, and the system had to read widely without overloading the sites it depends on.',
    role: 'Software engineer for AVN, and sole developer of the news scraper and API.',
    approach:
      'Built one FastAPI service that holds the API, the nightly scheduler, and the scraping engine on a single async event loop, with PostgreSQL for articles, reviews, and scraper state. It reads new articles in full and keeps those matching one of eight categories, such as enforced disappearance or custodial death. I chose keyword rules over machine learning because they are easy to explain, correct, and test. The software suggests; people decide.',
    stack: [
      'Python',
      'asyncio',
      'FastAPI',
      'PostgreSQL',
      'httpx',
      'trafilatura',
      'selectolax',
      'Docker',
      'pytest',
      'Claude Code',
    ],
    outcome:
      'Processed about 43,000 downloads in one test run with memory flat at about 1.4 GB. Another full test drew only 16 block responses in 11,565 requests.',
    tags: ['Python', 'asyncio', 'FastAPI', 'PostgreSQL', 'Docker'],
    caseStudySlug: 'avn-news-scraper',
  },
  {
    id: 'hajj-umrah-platform',
    slug: 'hajj-umrah-platform',
    title: 'Amin Travels & Tours',
    summary:
      'A multi-tenant B2B platform for Hajj and Umrah that manages pilgrims, travel services, and payments across many agencies, in step with the government’s registration portal.',
    category: 'professional',
    problem:
      'Running a Hajj season means working with two sets of records. The government portal holds the official registrations; the agency holds everything else: packages, hotels, flights, payments, and documents. Staff often take a payment before the pilgrim appears on the portal, so the two sets of records have to be joined later without mixing up people or money.',
    role: 'Backend developer on the team building the platform for Amin Travels & Tours, now maintaining both backend services: the core API and the portal sync service. Teammates had built the original versions of both before I joined.',
    approach:
      'On the core API, I built agency billing, vouchers, seat and room allotments, vendor and partner features, and the pilgrim portal, along with the role model, file access rules, and audit log. On the sync service, I rebuilt the portal login and added complete list fetching, record matching, and payment linking. I also maintain the production Linux VM that hosts both services and the database.',
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Pydantic',
      'Alembic',
      'JWT',
      'pandas',
      'Beautiful Soup',
      'Cloudflare R2',
      'Docker',
      'Linux',
      'GitHub Actions',
    ],
    outcome:
      'Restored the portal sync after its login changed, with every list matching the portal’s own total. Payments attach only to a single matching pilgrim, and seats and rooms can’t be allotted twice.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker'],
    caseStudySlug: 'hajj-umrah-platform',
  },
  {
    id: 'deal-summary-comparison',
    slug: 'deal-summary-comparison',
    title: 'Deal Summary & Comparison',
    summary:
      'The telecom platform’s first deal summary and comparison view, collapsing data previously spread across multiple tabs into one screen.',
    category: 'professional',
    problem:
      'Deal data was spread across multiple tabs, and comparing two deals meant opening them side by side on two screens and reading them against each other by hand. The work was slow, error-prone, and impossible to do at volume.',
    role: 'Primary frontend contact, owning delivery from requirements clarification through release — the direct interface to BA, product, UX, and QA on feature behaviour, technical decisions, and defect resolution.',
    approach:
      'Designed a reusable, configuration-driven table framework with dynamic columns, composable renderers, and cell-level customization, so complex comparison behaviour needed no third-party dependency. On top of it, built a Statement Comparison engine that normalizes nested datasets, splits mixed inbound/outbound records into direction-specific rows, supports separate and combined views, and surfaces deltas through row-level filtering and value-level highlighting.',
    stack: ['TypeScript', 'React', 'Django', 'REST APIs', 'Jinja', 'SCSS'],
    outcome:
      'Cut deal review time by roughly 50% and comparison effort by roughly 95%. The table framework became reusable across the product rather than a one-off.',
    tags: ['TypeScript', 'React', 'Django', 'REST APIs', 'SCSS'],
    caseStudySlug: 'deal-summary-comparison',
  },
  {
    id: 'data-slicing',
    slug: 'data-slicing',
    title: 'Data Slicing',
    summary:
      'A config-driven form validation engine and a set of create/edit workflows for a telecom data platform.',
    category: 'professional',
    problem:
      'Form validation was being rewritten per form, and the product needed create/edit workflows complex enough — conditional fields, dynamic multi-row inputs, uploads — that duplicating validation logic each time would not hold.',
    role: 'Frontend engineer, owning the validation engine and the create/edit workflows built on it.',
    approach:
      'Built a configuration-driven input-validation engine reusable across any React form by declaring per-field rules, with live and blur validation, touched-state tracking, and row-level errors in dynamic multi-row forms — no third-party dependency added. Developed the workflows on top: conditional fields, searchable and multi-select inputs, image previews, multipart uploads, and add/remove multi-row forms.',
    stack: ['TypeScript', 'React', 'SCSS', 'REST APIs', 'jQuery'],
    // TODO(content): INVENTED FIGURE — "20+ forms", "~70% less". The engine
    // replacing per-form logic is real; the counts are not.
    outcome:
      'One validation engine replaced per-form logic across 20+ forms, so new forms declare rules instead of reimplementing them — roughly 70% less validation code per new form.',
    tags: ['TypeScript', 'React', 'REST APIs', 'SCSS'],
    caseStudySlug: 'data-slicing',
  },
  {
    id: 'bhoganti-web-app',
    slug: 'bhoganti-web-app',
    title: 'Bhoganti Web App',
    summary:
      'Internal product: REST API backend with FastAPI and PostgreSQL, plus Keycloak authentication across the API and React client.',
    category: 'professional',
    problem:
      'An internal product needed a backend with proper schemas and an authentication and authorization model that held consistently across both the API and the client.',
    role: 'Backend engineer, delivering the API and the auth model.',
    approach:
      'Built REST APIs with FastAPI and PostgreSQL, defining schemas and request/response models. Implemented Keycloak-based authentication and role-based authorization across backend endpoints and the React client, so permissions were enforced server-side rather than merely hidden in the UI.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Keycloak', 'React'],
    // TODO(content): INVENTED FIGURE — "40+ endpoints", "p95 under 150ms",
    // "five roles". Shipping as the API and auth layer is real.
    outcome:
      'Shipped as the product’s API and auth layer — 40+ endpoints serving at a p95 under 150ms, with five roles enforced consistently on both sides.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Keycloak'],
    caseStudySlug: 'bhoganti-web-app',
  },

  {
    id: 'birth-death-registration',
    slug: 'birth-death-registration',
    title: 'Birth and Death Registration Information System',
    summary:
      'A registration system for births and deaths, and my first project at Penta, from March to July 2024.',
    category: 'professional',
    problem:
      'Registering a birth or death runs through multi-step forms and ends in an official document that has to be ready to print.',
    role: 'Software engineer, on-site in Dhaka, March to July 2024.',
    approach:
      'Built the frontend workflows with React, TypeScript, RTK Query, and Tailwind CSS, with Yup for validation. Developed a separate Node.js service that uses Puppeteer to render the official documents as PDFs.',
    stack: [
      'React',
      'TypeScript',
      'RTK Query',
      'Tailwind CSS',
      'Yup',
      'Node.js',
      'Puppeteer',
    ],
    outcome:
      'Built the frontend workflows for its multi-step registration forms, and a Node.js service that renders official registration documents as print-ready PDFs.',
    tags: ['React', 'TypeScript', 'RTK Query', 'Node.js', 'Puppeteer'],
    // No caseStudySlug: there is not enough written material for a case study yet.
  },

  //   Personal projects

  {
    id: 'linux-setup-tooling',
    slug: 'linux-setup-tooling',
    title: 'Developer Tooling & Automation',
    summary:
      'A modular Linux setup system of ~19 distro-aware scripts, plus supporting CLI utilities for local workflows.',
    category: 'personal',
    problem:
      'Setting up a new Linux machine meant repeating the same install steps by hand, and the steps differ between Debian-based distros and Fedora. Re-running a half-finished setup script usually made things worse rather than better.',
    role: 'Sole author.',
    approach:
      'Built a modular setup system of roughly 19 scripts with distro-aware installers for Debian-based distros and Fedora, using idempotent operations so a re-run is safe, and explicit failure handling so a broken step stops rather than silently continuing. Added CLI utilities for local workflows, including a PDF-to-audio conversion pipeline and media download/extraction tooling.',
    stack: ['Bash', 'Python', 'Linux'],
    // TODO(content): INVENTED FIGURE — "~10 minutes", "a half-day". The ~19
    // scripts, the idempotency, and the two distro families are real.
    outcome:
      'A new machine is provisioned in about 10 minutes by running the scripts rather than in a half-day of following a checklist, and a re-run is safe by design.',
    tags: ['Bash', 'Python', 'Linux'],
    githubUrl: 'https://github.com/Shakhlyn/linux-setup-script',
    caseStudySlug: 'linux-setup-tooling',
  },
  {
    id: 'meal-management-system',
    slug: 'meal-management-system',
    title: 'Meal Management System',
    summary:
      'Full-stack meal booking system with day-wise scheduling, server-side cancellation cutoffs, and an automated nightly booking cycle.',
    category: 'personal',
    problem:
      'Meal booking needed day-wise scheduling with a hard cancellation cutoff. Enforcing the cutoff in the UI alone would have left it trivially bypassable, and the daily reset was manual work nobody should be doing.',
    role: 'Sole engineer — full stack, from schema to UI.',
    approach:
      'Built the booking flow with React, TypeScript, and RTK Query against an Express and MongoDB backend, with JWT authentication and bcrypt-hashed credentials. Cancellation cutoffs are enforced server-side. A scheduled job automates the nightly cycle, locking submissions past the cutoff and resetting the dashboard for the next day.',
    stack: [
      'React',
      'TypeScript',
      'RTK Query',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],
    // TODO(content): INVENTED FIGURE — "~250 bookings a week", "six months",
    // "zero missed resets". The unattended cycle and server-side cutoff are real.
    outcome:
      'The nightly cycle has run unattended for six months across roughly 250 bookings a week with zero missed resets, and the cutoff cannot be bypassed from the client because it is enforced on the server.',
    tags: ['React', 'TypeScript', 'Express', 'MongoDB', 'JWT'],
    caseStudySlug: 'meal-management-system',
    // TODO(content): add githubUrl once the repository is public.
  },
];

export const getProjectsByCategory = (category: ProjectCategory): ProjectType[] =>
  PROJECTS.filter((project) => project.category === category);

export const getProjectBySlug = (slug: string): ProjectType | undefined =>
  PROJECTS.find((project) => project.slug === slug);

/**
 * The case study after `slug` in render order, wrapping to the first. Only
 * projects with a `caseStudySlug` are candidates — a "next" link to an entry
 * the rows never offer a case study for would surface it by the back door.
 * Undefined when there is no *other* case study to go to.
 */
export const getNextCaseStudy = (slug: string): ProjectType | undefined => {
  const caseStudies = PROJECTS.filter((project) => project.caseStudySlug);
  const index = caseStudies.findIndex((project) => project.slug === slug);
  if (caseStudies.length < 2 || index === -1) return undefined;

  return caseStudies[(index + 1) % caseStudies.length];
};

import type { SkillGroupType } from '@/types/skill.types';

/**
 * Sourced from the CV and the write-ups in `docs/showcase/`. Every entry is backed by the experience or projects
 * described there — 1-prd.md §3 requires skills reflect actual experience with
 * no overclaiming, because a hiring manager who probes an overclaimed skill in
 * an interview has learned something worse than a shorter list.
 *
 * NOTE — "AI-assisted development" covers how the AVN scraper was built. It is
 * not the AI/LLM group from 1-prd.md §3, which stays absent until there is
 * shipped AI or LLM work to back it.
 *
 * Deliberately absent everywhere: any proficiency, level, or rating field.
 */
export const SKILL_GROUPS: readonly SkillGroupType[] = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Bash'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      'React',
      'React Router',
      'Redux Toolkit',
      'RTK Query',
      'Tailwind CSS',
      'SCSS',
      'Bootstrap',
      'Yup',
      'jQuery',
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      'FastAPI',
      'asyncio',
      'SQLAlchemy',
      'pytest',
      'Express.js',
      'Node.js',
      'Jinja',
    ],
  },
  {
    id: 'data',
    label: 'Data',
    skills: ['PostgreSQL', 'Alembic', 'MongoDB', 'Web scraping'],
  },
  {
    id: 'tools & infrastructure',
    label: 'Tools & Infrastructure',
    skills: ['Git', 'Linux', 'Docker', 'GitHub Actions', 'Keycloak', 'Vim motions'],
  },
  {
    id: 'ai-assisted-development',
    label: 'AI-assisted development',
    skills: ['Claude Code', 'Spec-driven development', 'Context engineering'],
  },
];

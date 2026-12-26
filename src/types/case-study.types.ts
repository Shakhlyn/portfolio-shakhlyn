export interface CaseStudyMetricType {
  value: string;
  label: string;
}

export interface CaseStudyStepType {
  title: string;
  description: string;
}

export interface CaseStudyChallengeType {
  title: string;
  problem: string;
  solution: string;
}

/**
 * The longer material behind a case study. A project without it renders the
 * four core sections alone, so no field here is ever padded to fill a page.
 */
export interface CaseStudyDetailType {
  /** Human-readable range of the author's own involvement. */
  timeline: string;
  metrics: readonly CaseStudyMetricType[];
  /** The main flow through the system, in order. */
  steps: readonly CaseStudyStepType[];
  challenges: readonly CaseStudyChallengeType[];
  /** What the system does not do yet, stated plainly. */
  limits: readonly string[];
}

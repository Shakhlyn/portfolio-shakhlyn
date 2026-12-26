import type { ReactElement } from 'react';

import type { CaseStudyMetricType } from '@/types/case-study.types';

interface CaseStudyMetricsProps {
  metrics: readonly CaseStudyMetricType[];
}

/**
 * The case study's key numbers. Reversed visually so the figure leads, while
 * the `dt` label still comes first for a screen reader.
 */
export const CaseStudyMetrics = ({
  metrics,
}: CaseStudyMetricsProps): ReactElement | null => {
  if (metrics.length === 0) return null;

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-12">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-body-sm text-fg-muted md:text-body-sm-md">
            {metric.label}
          </dt>
          <dd className="text-h1 text-fg md:text-h1-md">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
};

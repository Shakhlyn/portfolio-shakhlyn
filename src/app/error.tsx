'use client';

import type { ReactElement } from 'react';

import { ErrorFallback } from '@/components/layout/ErrorFallback';

interface ErrorRouteProps {
  error: Error & { digest?: string };
}

/**
 * The route-level error boundary (AGENTS.md §5). Next mounts it inside the
 * root layout, so a page that throws keeps its header, footer, and theme, and
 * never white-screens in front of a recruiter.
 */
const ErrorRoute = ({ error }: ErrorRouteProps): ReactElement => (
  <ErrorFallback detail={error.stack ?? error.message} />
);

export default ErrorRoute;

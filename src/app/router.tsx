import { createBrowserRouter } from 'react-router-dom';

import { RootLayout } from '@/components/layout/RootLayout';
import { RouteErrorBoundary } from '@/components/layout/RouteErrorBoundary';
import { HomePage } from '@/views/HomePage';
import { NotFoundPage } from '@/views/NotFoundPage';

/**
 * All route config lives here and nowhere else (AGENTS.md §8).
 *
 * Home is eager — it is the LCP route. Everything else is lazy via the router's
 * native `lazy:`, which resolves before rendering, so there is no Suspense
 * fallback flash between routes.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'projects/:slug',
        lazy: async () => {
          const { ProjectPage } = await import('@/views/ProjectPage');
          return { Component: ProjectPage };
        },
        errorElement: <RouteErrorBoundary />,
      },
      {
        path: 'resume',
        lazy: async () => {
          const { ResumePage } = await import('@/views/ResumePage');
          return { Component: ResumePage };
        },
        errorElement: <RouteErrorBoundary />,
      },
      {
        path: 'writing',
        lazy: async () => {
          const { WritingPage } = await import('@/views/WritingPage');
          return { Component: WritingPage };
        },
        errorElement: <RouteErrorBoundary />,
      },
      {
        path: 'writing/:slug',
        lazy: async () => {
          const { WritingPostPage } = await import('@/views/WritingPostPage');
          return { Component: WritingPostPage };
        },
        errorElement: <RouteErrorBoundary />,
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

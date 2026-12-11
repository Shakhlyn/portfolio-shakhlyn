'use client';

import dynamic from 'next/dynamic';
import type { ReactElement } from 'react';

/**
 * Client-only: React Router's browser router reads `window` at module scope
 * and cannot render on the server. Temporary, like the route that mounts it.
 */
const App = dynamic(() => import('@/app/App').then((module) => module.App), {
  ssr: false,
});

export const SpaEntry = (): ReactElement => <App />;

'use client';

import type { ReactElement } from 'react';

import { ErrorFallback } from '@/components/layout/ErrorFallback';

import '@/styles/index.css';

interface GlobalErrorProps {
  error: Error & { digest?: string };
}

/**
 * Last resort, for an error in the root layout itself — the header, say. It
 * replaces the whole document, so it renders its own <html> and imports the
 * stylesheet the layout would have.
 */
const GlobalError = ({ error }: GlobalErrorProps): ReactElement => (
  <html lang="en">
    <body>
      <ErrorFallback detail={error.stack ?? error.message} />
    </body>
  </html>
);

export default GlobalError;

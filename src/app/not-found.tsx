import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { NOT_FOUND_METADATA } from '@/data/metadata';
import { buildMetadata } from '@/lib/metadata';
import { NotFoundPage } from '@/views/NotFoundPage';

export const metadata: Metadata = buildMetadata(NOT_FOUND_METADATA);

const NotFoundRoute = (): ReactElement => <NotFoundPage />;

export default NotFoundRoute;

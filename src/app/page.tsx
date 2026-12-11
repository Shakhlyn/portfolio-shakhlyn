import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { HOME_METADATA } from '@/data/metadata';
import { buildMetadata } from '@/lib/metadata';
import { HomePage } from '@/views/HomePage';

export const metadata: Metadata = buildMetadata(HOME_METADATA);

const HomeRoute = (): ReactElement => <HomePage />;

export default HomeRoute;

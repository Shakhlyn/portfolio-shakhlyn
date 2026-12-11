import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { RESUME_METADATA } from '@/data/metadata';
import { buildMetadata } from '@/lib/metadata';
import { ResumePage } from '@/views/ResumePage';

export const metadata: Metadata = buildMetadata(RESUME_METADATA);

const ResumeRoute = (): ReactElement => <ResumePage />;

export default ResumeRoute;

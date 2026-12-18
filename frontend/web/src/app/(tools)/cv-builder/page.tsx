import type { Metadata } from 'next';

import { CvBuilder } from '@/tools/cv-builder/cv-builder';

export const metadata: Metadata = { title: 'CV & Cover Letter' };

export default function Page() {
  return <CvBuilder />;
}

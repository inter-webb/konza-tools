import type { Metadata } from 'next';

import { PDFMerge } from '@/tools/pdf-merge/pdf-merge';

export const metadata: Metadata = { title: 'PDF Merge' };

export default function Page() {
  return <PDFMerge />;
}

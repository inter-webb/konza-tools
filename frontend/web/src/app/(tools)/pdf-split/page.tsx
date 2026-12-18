import type { Metadata } from 'next';

import { PDFSplit } from '@/tools/pdf-split/pdf-split';

export const metadata: Metadata = { title: 'PDF Split' };

export default function Page() {
  return <PDFSplit />;
}

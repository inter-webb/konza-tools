import type { Metadata } from 'next';

import { PDFCompress } from '@/tools/pdf-compress/pdf-compress';

export const metadata: Metadata = { title: 'PDF Compress' };

export default function Page() {
  return <PDFCompress />;
}

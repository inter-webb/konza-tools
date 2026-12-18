import type { Metadata } from 'next';

import { PDFConvert } from '@/tools/pdf-convert/pdf-convert';

export const metadata: Metadata = { title: 'Images to PDF' };

export default function Page() {
  return <PDFConvert />;
}

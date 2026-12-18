import type { Metadata } from 'next';

import { PDFConvert } from '@/tools/pdf-convert/pdf-convert';

export const metadata: Metadata = { title: 'PDF Convert' };

export default function Page() {
  return <PDFConvert />;
}

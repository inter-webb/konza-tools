import type { Metadata } from 'next';

import { TextExtractor } from '@/tools/text-extractor/text-extractor';

export const metadata: Metadata = { title: 'Text Extractor' };

export default function Page() {
  return <TextExtractor />;
}

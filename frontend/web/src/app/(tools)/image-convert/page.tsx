import type { Metadata } from 'next';

import { ImageConvert } from '@/tools/image-convert/image-convert';

export const metadata: Metadata = { title: 'Image Convert' };

export default function Page() {
  return <ImageConvert />;
}

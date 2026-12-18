import type { Metadata } from 'next';

import { ImageCompress } from '@/tools/image-compress/image-compress';

export const metadata: Metadata = { title: 'Image Compress' };

export default function Page() {
  return <ImageCompress />;
}

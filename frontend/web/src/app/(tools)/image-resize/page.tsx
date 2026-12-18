import type { Metadata } from 'next';

import { ImageResize } from '@/tools/image-resize/image-resize';

export const metadata: Metadata = { title: 'Image Resize' };

export default function Page() {
  return <ImageResize />;
}

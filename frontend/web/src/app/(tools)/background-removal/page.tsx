import type { Metadata } from 'next';

import { BackgroundRemoval } from '@/tools/background-removal/background-removal';

export const metadata: Metadata = { title: 'Background Removal' };

export default function Page() {
  return <BackgroundRemoval />;
}

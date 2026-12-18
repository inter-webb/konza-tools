import type { Metadata } from 'next';

import { PassportPhoto } from '@/tools/passport-photo/passport-photo';

export const metadata: Metadata = { title: 'Passport & ID Photos' };

export default function Page() {
  return <PassportPhoto />;
}

import { redirect } from 'next/navigation';
import { PropsWithChildren } from 'react';

import { verifySession } from '@/lib/session';
import ProtectedLayout from './_private';

export default async function DashboardLayout({ children }: PropsWithChildren) {
  const session = await verifySession();

  // if (!session?.accessToken) redirect('/login');

  return <ProtectedLayout>{children}</ProtectedLayout>;
}

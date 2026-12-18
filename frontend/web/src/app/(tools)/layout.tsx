import type { PropsWithChildren } from 'react';

import { AppShell } from '@/components/layout/app-shell';

export default function ToolsLayout({ children }: PropsWithChildren) {
  return <AppShell>{children}</AppShell>;
}

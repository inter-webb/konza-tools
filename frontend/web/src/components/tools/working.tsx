import type { PropsWithChildren } from 'react';

import { WorkingGear } from '@/components/layout/logo';

/** Button label while a tool works, with optional progress. */
export function Working({ children }: PropsWithChildren) {
  return (
    <>
      <WorkingGear />
      <span>Working... {children}</span>
    </>
  );
}

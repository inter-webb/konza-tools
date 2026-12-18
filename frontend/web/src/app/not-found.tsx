import type { CSSProperties } from 'react';

import { LogoMark } from '@/components/layout/logo';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-4 text-center">
      <LogoMark
        className="size-28"
        style={{ '--mark-gap': 'var(--background)' } as CSSProperties}
      />
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="text-gray-600">That page does not exist or has moved.</p>
      <Button href="/">See all tools</Button>
    </main>
  );
}

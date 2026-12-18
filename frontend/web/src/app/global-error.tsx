'use client';

import './globals.css';

import { useEffect } from 'react';

import { Button } from '@/components/ui/button';

/** Replaces the whole page, layout included, when the app itself breaks. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.error('Global error:', error);
    }
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-4 text-center">
          <h1 className="text-3xl font-extrabold">Something broke</h1>
          <p className="max-w-[40ch] text-gray-600">
            The fault is ours. Your files are still on your device.
          </p>
          <Button onClick={reset}>Try again</Button>
          <Button href="/" variant="ghost">
            See all tools
          </Button>
        </main>
      </body>
    </html>
  );
}

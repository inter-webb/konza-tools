'use client';
import { ThemeProvider } from 'next-themes';
import type { PropsWithChildren } from 'react';

export default function Providers({ children }: PropsWithChildren) {
  // shortcut: light only, because the tool screens use fixed gray/white classes;
  // allow dark once they use theme colors
  return (
    <ThemeProvider attribute="class" forcedTheme="light">
      {children}
    </ThemeProvider>
  );
}

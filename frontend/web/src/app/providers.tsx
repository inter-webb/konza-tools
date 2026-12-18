'use client';
import { Toast } from '@heroui/react';
import { ThemeProvider } from 'next-themes';
import type { PropsWithChildren } from 'react';

export default function Providers({ children }: PropsWithChildren) {
  // shortcut: light only, because the tool screens use fixed gray/white classes;
  // allow dark once they use theme colors
  return (
    <ThemeProvider attribute="class" forcedTheme="light">
      {children}
      <Toast.Provider placement="top end" />
    </ThemeProvider>
  );
}

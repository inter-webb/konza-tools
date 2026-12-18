import type { Metadata, Viewport } from 'next';
import type { PropsWithChildren } from 'react';

import './globals.css';

import Providers from './providers';

export const metadata: Metadata = {
  title: {
    template: '%s | Konza',
    default: 'Konza - Sort it. Pay only when you use it.',
  },
  description:
    'Pay-per-use tools for Zambia. Sort it. Pay only when you use it.',
  applicationName: 'Konza',
};

export const viewport: Viewport = { themeColor: '#fafdfb' };

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html suppressHydrationWarning data-scroll-behavior="smooth" lang="en">
      <body className="bg-background antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

'use client';

import { Menu } from 'lucide-react';
import { type PropsWithChildren, useState } from 'react';

import { Sidebar } from '@/components/layout/sidebar';
import { ToolFinder } from '@/components/layout/tool-finder';
import { Button } from '@/components/ui/button';

export function AppShell({ children }: PropsWithChildren) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-gray-50">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
          <Button
            aria-label="Open menu"
            size="sm"
            variant="ghost"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <span className="font-bold text-gray-900">Konza</span>
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      <ToolFinder />
    </div>
  );
}

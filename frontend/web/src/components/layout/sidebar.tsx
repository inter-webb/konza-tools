'use client';

import { Sparkles, X } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { categories } from '@/tools/registry';

const links = [
  { name: 'All tools', href: '/' },
  ...categories.map(({ id, name }) => ({ name, href: `/#${id}` })),
];

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && (
        <div
          aria-hidden
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed z-50 h-full w-64 shrink-0 flex-col border-r border-gray-200 bg-white p-6 lg:static lg:flex',
          open ? 'flex' : 'hidden',
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <Link
            className="flex items-center gap-2 text-xl font-bold text-gray-900"
            href="/"
            onClick={onClose}
          >
            <Sparkles className="h-5 w-5 text-purple-600" />
            Konza
          </Link>
          <Button
            aria-label="Close menu"
            className="lg:hidden"
            size="sm"
            variant="ghost"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              className="rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-700"
              href={link.href}
              onClick={onClose}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}

'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LogoMark } from '@/components/layout/logo';
import { Button } from '@/components/ui/button';
import { supportEmail } from '@/lib/contact';
import { cn } from '@/lib/utils';
import { tools } from '@/tools/registry';

const links = [
  { name: 'All tools', href: '/' },
  ...tools
    .filter((tool) => tool.status === 'ready')
    .map(({ id, name }) => ({ name, href: `/${id}` })),
];

/** The menu. Give `onClose` when it is shown as a drawer. */
export function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col overflow-y-auto p-4">
      <div className="mb-6 flex items-center justify-between">
        <Link
          className="group flex min-h-11 items-center gap-2 rounded-lg px-2 font-display text-2xl font-extrabold text-gray-900"
          href="/"
          onClick={onClose}
        >
          <LogoMark className="size-9" />
          Konza
        </Link>
        {onClose && (
          <Button
            aria-label="Close menu"
            className="min-w-11 px-0"
            variant="ghost"
            onClick={onClose}
          >
            <X />
          </Button>
        )}
      </div>

      <nav aria-label="Tools" className="flex flex-col gap-1">
        {links.map((link) => {
          const current = link.href === pathname;

          return (
            <Link
              key={link.href}
              aria-current={current ? 'page' : undefined}
              className={cn(
                'rounded-xl px-3 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 active:bg-gray-200',
                current && 'bg-gray-200 font-semibold text-gray-900',
              )}
              href={link.href}
              onClick={onClose}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col pt-6 text-sm text-gray-600">
        <Link
          className="px-3 py-3 hover:underline"
          href="/terms"
          onClick={onClose}
        >
          Terms of use
        </Link>
        <Link
          className="px-3 py-3 hover:underline"
          href="/privacy"
          onClick={onClose}
        >
          Privacy policy
        </Link>
        <a
          className="px-3 py-3 hover:underline"
          href={`mailto:${supportEmail}`}
        >
          {supportEmail}
        </a>
      </div>
    </div>
  );
}

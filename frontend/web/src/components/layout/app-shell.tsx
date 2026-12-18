'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { type PropsWithChildren, useRef } from 'react';

import { LogoMark } from '@/components/layout/logo';
import { Sidebar } from '@/components/layout/sidebar';
import { Button } from '@/components/ui/button';

export function AppShell({ children }: PropsWithChildren) {
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <div className="lg:flex">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r bg-white lg:block">
        <Sidebar />
      </aside>

      {/* A native dialog keeps focus inside, closes on Escape and gives focus back */}
      <dialog
        ref={menu}
        aria-label="Menu"
        className="nav-drawer m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-white"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <Sidebar onClose={closeMenu} />
      </dialog>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white py-1.5 pr-2 pl-4 lg:hidden">
          <Link
            className="group flex min-h-11 items-center gap-2 rounded-lg font-display text-xl font-extrabold text-gray-900"
            href="/"
          >
            <LogoMark className="size-8" />
            Konza
          </Link>
          <Button
            aria-label="Open menu"
            className="min-w-11 px-0"
            variant="ghost"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </Button>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}

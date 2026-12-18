'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { type PropsWithChildren, useRef } from 'react';

import { LogoMark } from '@/components/layout/logo';
import { Sidebar } from '@/components/layout/sidebar';
import { Button } from '@/components/ui/button';
import { categories } from '@/tools/registry';

export function AppShell({ children }: PropsWithChildren) {
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  return (
    <>
      {/* A native dialog keeps focus inside, closes on Escape and gives focus back */}
      <dialog
        ref={menu}
        aria-label="Menu"
        className="nav-drawer m-0 h-dvh max-h-none w-80 max-w-[85vw] bg-white"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <Sidebar onClose={closeMenu} />
      </dialog>

      <header className="sticky top-0 z-20 bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-1 px-4">
          <Link
            className="group mr-auto flex min-h-11 items-center gap-2 rounded-lg font-display text-[1.375rem] tracking-tight text-gray-900"
            href="/"
          >
            <LogoMark className="size-9" />
            Konza
          </Link>
          <nav aria-label="Kinds of tools" className="hidden md:flex">
            {categories.map(({ id, name }) => (
              <Link
                key={id}
                className="flex min-h-11 items-center rounded-full px-4 font-semibold hover:bg-gray-100"
                href={`/#${id}`}
              >
                {name}
              </Link>
            ))}
          </nav>
          <Button
            aria-label="Open menu"
            className="gap-2 bg-gray-100 px-4"
            variant="ghost"
            onClick={() => menu.current?.showModal()}
          >
            Menu
            <Menu aria-hidden />
          </Button>
        </div>
      </header>
      <main>{children}</main>
    </>
  );
}

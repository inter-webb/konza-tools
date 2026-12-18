import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { PropsWithChildren } from 'react';

import { UnusedPayment } from '@/components/payment/unused-payment';
import { ToolPicture } from '@/components/tools/tool-picture';
import { paymentsOn } from '@/lib/payments';
import { tools } from '@/tools/registry';

/** Page frame every tool uses: back link, picture, name and description. */
export function ToolPage({ id, children }: PropsWithChildren<{ id: string }>) {
  const tool = tools.find((item) => item.id === id);

  if (!tool) throw new Error(`Tool "${id}" is not in src/tools/registry.ts`);

  return (
    <div className="mx-auto max-w-2xl px-4 pt-2 pb-16 lg:pt-6">
      <Link
        className="group mb-1 -ml-3 inline-flex min-h-11 items-center gap-2 rounded-full px-3 hover:bg-gray-100 sm:mb-2 font-semibold text-gray-700 hover:text-gray-900"
        href="/"
      >
        <ArrowLeft
          aria-hidden
          className="size-5 transition-transform group-hover:-translate-x-1"
        />
        All tools
      </Link>
      <div className="mb-5 flex animate-rise items-center gap-3 sm:mb-6 sm:gap-4">
        <ToolPicture
          className="w-16 shrink-0 rounded-xl p-1 sm:w-32 sm:rounded-2xl sm:p-2"
          id={id}
        />
        <div>
          <h1 className="text-[1.75rem] leading-[1.08] font-medium text-gray-900 sm:text-4xl">
            {tool.name}
          </h1>
          <p className="mt-1 text-sm leading-snug text-gray-600 sm:mt-2 sm:text-base">
            {tool.description}.{' '}
            {paymentsOn()
              ? 'You see the price before you pay.'
              : 'Free for now.'}
          </p>
        </div>
      </div>
      <div className="space-y-5">
        <UnusedPayment />
        {children}
      </div>
    </div>
  );
}

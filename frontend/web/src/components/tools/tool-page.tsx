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
    <div className="mx-auto max-w-2xl px-4 pt-2 pb-16 lg:p-8">
      <Link
        className="group mb-2 inline-flex min-h-11 items-center gap-2 rounded-lg pr-3 font-semibold text-gray-700 hover:text-gray-900"
        href="/"
      >
        <ArrowLeft
          aria-hidden
          className="size-5 transition-transform group-hover:-translate-x-1"
        />
        All tools
      </Link>
      <div className="mb-6 flex animate-rise items-center gap-4">
        <ToolPicture
          className="w-24 shrink-0 rounded-2xl p-2 sm:w-32"
          id={id}
        />
        <div>
          <h1 className="text-3xl leading-none font-extrabold text-gray-900">
            {tool.name}
          </h1>
          <p className="mt-2 leading-snug text-gray-600">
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

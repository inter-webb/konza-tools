import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { ToolPicture } from '@/components/tools/tool-picture';
import type { Tool } from '@/tools/registry';

/** A tool that works today. `order` staggers the entrance. */
export function ToolCard({ tool, order = 0 }: { tool: Tool; order?: number }) {
  return (
    <Link
      className="group flex h-full animate-rise overflow-hidden rounded-2xl border bg-white transition-[border-color,transform] duration-200 hover:border-accent active:scale-[0.98]"
      href={`/${tool.id}`}
      style={{ animationDelay: `${order * 70}ms` } as CSSProperties}
    >
      <ToolPicture className="w-28 shrink-0 p-2 sm:w-40 sm:p-4" id={tool.id} />
      <div className="flex min-w-0 flex-1 items-center gap-3 p-4 sm:p-5">
        <div className="flex-1">
          <h3 className="text-lg leading-tight font-bold text-gray-900 sm:text-xl">
            {tool.name}
          </h3>
          <div className="mt-1 text-sm leading-snug text-gray-600">
            {tool.description}
          </div>
        </div>
        <ArrowRight
          aria-hidden
          className="size-5 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}

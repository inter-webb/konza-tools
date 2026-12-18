import { ArrowLeft } from 'lucide-react';
import type { PropsWithChildren } from 'react';

import { Button } from '@/components/ui/button';
import { tools } from '@/tools/registry';

/** Page frame every tool uses: back link, name and description. */
export function ToolPage({ id, children }: PropsWithChildren<{ id: string }>) {
  const tool = tools.find((item) => item.id === id);

  if (!tool) throw new Error(`Tool "${id}" is not in src/tools/registry.ts`);

  return (
    <div className="mx-auto max-w-2xl p-4 pb-28 lg:p-8">
      <Button className="mb-4 gap-2 px-0" href="/" size="sm" variant="ghost">
        <ArrowLeft className="h-4 w-4" />
        All tools
      </Button>
      <h1 className="text-2xl font-bold text-gray-900">{tool.name}</h1>
      <p className="mb-6 mt-1 text-gray-600">{tool.description}</p>
      <div className="space-y-6">{children}</div>
    </div>
  );
}

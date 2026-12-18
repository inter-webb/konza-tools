import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Tool } from '@/tools/registry';

export function ToolCard({ tool }: { tool: Tool }) {
  const ready = tool.status === 'ready';
  const card = (
    <Card
      className={cn(
        'h-full rounded-2xl p-6',
        ready ? 'transition-shadow hover:shadow-lg' : 'opacity-60',
      )}
    >
      <h3 className="mb-2 font-bold text-gray-900">{tool.name}</h3>
      <p className="mb-4 text-sm leading-relaxed text-gray-600">
        {tool.description}
      </p>
      <Badge
        className={
          ready
            ? 'border-green-200 bg-green-50 text-green-700'
            : 'border-yellow-200 bg-yellow-50 text-yellow-800'
        }
        variant="outline"
      >
        {ready ? 'Ready to use' : 'Coming soon'}
      </Badge>
    </Card>
  );

  return ready ? <Link href={`/${tool.id}`}>{card}</Link> : card;
}

import { useState } from 'react';

import { Card } from '@/components/ui/card';
import { formatFileSize } from '@/lib/files';
import { cn } from '@/lib/utils';

export type Result = { name: string; url: string; before: number; blob: Blob };

/**
 * One finished photo. `showSaving` adds a bar of how much of the size is left.
 * `showPreview` shows it large, with squares behind the clear parts.
 */
export function ResultCard({
  result,
  showSaving,
  showPreview = false,
}: {
  result: Result;
  showSaving: boolean;
  showPreview?: boolean;
}) {
  const [size, setSize] = useState('');
  const left = Math.min(result.blob.size / result.before, 1);

  return (
    <Card className="animate-rise p-4">
      <div
        className={cn('flex gap-3', showPreview ? 'flex-col' : 'items-center')}
      >
        {/* No pointer events: a long press would save it without paying */}
        {/* eslint-disable-next-line @next/next/no-img-element -- local object URL */}
        <img
          alt=""
          className={cn(
            'pointer-events-none rounded-xl select-none',
            showPreview
              ? 'mx-auto max-h-80 max-w-full bg-[repeating-conic-gradient(var(--color-gray-200)_0_25%,white_0_50%)] bg-size-[20px_20px]'
              : 'size-16 object-cover',
          )}
          src={result.url}
          onLoad={({ currentTarget: image }) =>
            setSize(`${image.naturalWidth} × ${image.naturalHeight} pixels`)
          }
        />
        <div className="min-w-0 flex-1 text-sm">
          <p className="line-clamp-2 font-semibold wrap-anywhere text-gray-900">
            {result.name}
          </p>
          <p className="text-gray-600">{size}</p>
        </div>
      </div>

      {showSaving && (
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full origin-left animate-shrink rounded-full bg-accent"
            style={{ width: `${left * 100}%` }}
          />
        </div>
      )}
      <div className="mt-2 flex flex-wrap justify-between gap-x-4 text-sm tabular-nums">
        <p className="text-gray-600">
          {formatFileSize(result.before)} to {formatFileSize(result.blob.size)}
        </p>
        {showSaving &&
          (left < 1 ? (
            <p className="font-semibold text-accent">
              {Math.round((1 - left) * 100)}% smaller
            </p>
          ) : (
            <p className="font-medium text-amber-800">
              Not smaller. Try JPEG or a lower quality.
            </p>
          ))}
      </div>
    </Card>
  );
}

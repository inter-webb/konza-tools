import { ArrowDown, ArrowUp, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { formatFileSize } from '@/lib/files';

/** Chosen files in order, with buttons to move and remove them. */
export function FileOrderList({
  files,
  disabled,
  onChange,
}: {
  files: File[];
  disabled?: boolean;
  onChange: (files: File[]) => void;
}) {
  const moveUp = (index: number) => {
    const next = [...files];

    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    onChange(next);
  };

  return (
    <ol aria-label="Chosen files" className="space-y-2">
      {files.map((file, index) => (
        <li key={`${index}-${file.name}`} className="animate-rise">
          <Card className="flex items-center rounded-2xl p-2 pl-4">
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium wrap-anywhere">
                {index + 1}.&nbsp;{file.name}
              </p>
              <p className="text-gray-600">{formatFileSize(file.size)}</p>
            </div>
            <Button
              aria-label={`Move ${file.name} up`}
              className="h-11 w-11 min-w-0 p-0"
              isDisabled={disabled || index === 0}
              variant="ghost"
              onClick={() => moveUp(index)}
            >
              <ArrowUp className="h-5 w-5" />
            </Button>
            <Button
              aria-label={`Move ${file.name} down`}
              className="h-11 w-11 min-w-0 p-0"
              isDisabled={disabled || index === files.length - 1}
              variant="ghost"
              onClick={() => moveUp(index + 1)}
            >
              <ArrowDown className="h-5 w-5" />
            </Button>
            <Button
              aria-label={`Remove ${file.name}`}
              className="h-11 w-11 min-w-0 p-0"
              isDisabled={disabled}
              variant="ghost"
              onClick={() => onChange(files.filter((_, i) => i !== index))}
            >
              <X className="h-5 w-5" />
            </Button>
          </Card>
        </li>
      ))}
    </ol>
  );
}

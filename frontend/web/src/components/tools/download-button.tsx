'use client';

import { Download } from 'lucide-react';

import { ShortName } from '@/components/tools/short-name';
import { Button } from '@/components/ui/button';
import { downloadBlob } from '@/lib/files';
import { forgetReference } from '@/lib/payments';

/** Saves a result. The first download uses up the payment. */
export function DownloadButton({ blob, name }: { blob: Blob; name: string }) {
  return (
    <Button
      className="w-full min-w-0"
      end={Download}
      onClick={() => {
        downloadBlob(blob, name);
        forgetReference();
      }}
    >
      <span className="min-w-0 leading-tight">
        Download <ShortName>{name}</ShortName>
      </span>
    </Button>
  );
}

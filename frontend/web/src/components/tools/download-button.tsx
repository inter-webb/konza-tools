'use client';

import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { downloadBlob } from '@/lib/files';
import { forgetReference } from '@/lib/payments';

/** Saves a result. The first download uses up the payment. */
export function DownloadButton({ blob, name }: { blob: Blob; name: string }) {
  return (
    <Button
      className="w-full min-w-0 gap-2"
      onClick={() => {
        downloadBlob(blob, name);
        forgetReference();
      }}
    >
      <Download className="h-5 w-5 shrink-0" />
      {/* Wraps, because names from WhatsApp differ only at the end */}
      <span className="min-w-0 py-2 whitespace-normal wrap-anywhere">
        Download {name}
      </span>
    </Button>
  );
}

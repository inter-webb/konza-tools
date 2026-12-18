'use client';

import { Download } from 'lucide-react';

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
      {/* Wraps, because names from WhatsApp differ only at the end */}
      <span className="min-w-0 whitespace-normal wrap-anywhere">
        Download {name}
      </span>
    </Button>
  );
}

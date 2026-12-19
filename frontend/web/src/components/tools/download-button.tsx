'use client';

import { Download } from 'lucide-react';
import { useContext } from 'react';

import { FreeTool } from '@/components/payment/free-tool';
import { ShortName } from '@/components/tools/short-name';
import { Button } from '@/components/ui/button';
import { downloadBlob } from '@/lib/files';
import { forgetReference } from '@/lib/payments';

/** Saves a result. The first download uses up the payment, but not in a free tool. */
export function DownloadButton({ blob, name }: { blob: Blob; name: string }) {
  const isFree = useContext(FreeTool);

  return (
    <Button
      className="w-full min-w-0"
      end={Download}
      onClick={() => {
        downloadBlob(blob, name);
        if (!isFree) forgetReference();
      }}
    >
      <span className="min-w-0 leading-tight">
        Download <ShortName>{name}</ShortName>
      </span>
    </Button>
  );
}

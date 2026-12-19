'use client';

import { ImageIcon } from 'lucide-react';
import { type PropsWithChildren, useEffect, useRef, useState } from 'react';

import { PaymentGate } from '@/components/payment/payment-gate';
import { DownloadButton } from '@/components/tools/download-button';
import { ErrorMessage } from '@/components/tools/error-message';
import { FilePicker } from '@/components/tools/file-picker';
import { type Result, ResultCard } from '@/components/tools/result-card';
import { ResultHeading } from '@/components/tools/result-heading';
import { ToolPage } from '@/components/tools/tool-page';
import { Working } from '@/components/tools/working';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type Output = { name: string; blob: Blob };

/** The whole screen of a tool that changes photos one by one. */
export function ImageTool({
  id,
  action,
  isReady = true,
  showSaving = false,
  showPreview = false,
  advice = 'Try a JPEG or PNG copy.',
  process,
  children,
}: PropsWithChildren<{
  id: string;
  /** Text of the start button. */
  action: string;
  /** False while the settings are not complete. */
  isReady?: boolean;
  /** Show how much smaller each file became. */
  showSaving?: boolean;
  /** Show each result large, to judge it before paying. */
  showPreview?: boolean;
  /** What to do when a photo fails. */
  advice?: string;
  process: (file: File) => Promise<Output>;
}>) {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<Result[]>([]);
  const [failed, setFailed] = useState<string[]>([]);
  const [isWorking, setIsWorking] = useState(false);
  const urls = useRef<string[]>([]);

  const clearResults = () => {
    urls.current.forEach((url) => URL.revokeObjectURL(url));
    urls.current = [];
    setResults([]);
    setFailed([]);
  };

  // Free the images when the user leaves the page
  useEffect(
    () => () => urls.current.forEach((url) => URL.revokeObjectURL(url)),
    [],
  );

  const handleStart = async () => {
    clearResults();
    setIsWorking(true);

    // One at a time, because phones run out of memory on several large photos
    for (const file of files) {
      try {
        const output = await process(file);
        const url = URL.createObjectURL(output.blob);

        urls.current.push(url);
        setResults((previous) => [
          ...previous,
          { ...output, url, before: file.size },
        ]);
      } catch {
        setFailed((previous) => [...previous, file.name]);
      }
    }
    setIsWorking(false);
  };

  return (
    <ToolPage id={id}>
      <FilePicker
        accept={{ 'image/*': [] }}
        disabled={isWorking}
        icon={ImageIcon}
        label="Choose photos"
        photos={files}
        text={
          files.length > 0
            ? `${files.length} chosen. Tap to change`
            : 'Tap to choose photos'
        }
        onChoose={(chosen) => {
          clearResults();
          setFiles(chosen);
        }}
      />

      <Card className="space-y-6 rounded-2xl p-4">
        <fieldset className="space-y-6" disabled={isWorking}>
          {children}
        </fieldset>

        <Button
          className="w-full"
          isDisabled={files.length === 0 || !isReady || isWorking}
          onClick={handleStart}
        >
          {isWorking ? (
            <Working>
              {results.length + failed.length} of {files.length}
            </Working>
          ) : (
            action
          )}
        </Button>
      </Card>

      {!isWorking && results.length > 0 && (
        <ResultHeading>
          {results.length === 1
            ? 'Your photo is ready'
            : `${results.length} photos are ready`}
        </ResultHeading>
      )}

      {!isWorking && failed.length > 0 && (
        <ErrorMessage>
          This browser could not process {failed.join(', ')}. {advice}
        </ErrorMessage>
      )}

      <ul aria-label="Results" className="space-y-3">
        {results.map((result) => (
          <li key={result.url}>
            <ResultCard
              result={result}
              showPreview={showPreview}
              showSaving={showSaving}
            />
          </li>
        ))}
      </ul>

      {!isWorking && results.length > 0 && (
        <PaymentGate>
          {results.map(({ url, blob, name }) => (
            <DownloadButton key={url} blob={blob} name={name} />
          ))}
        </PaymentGate>
      )}
    </ToolPage>
  );
}

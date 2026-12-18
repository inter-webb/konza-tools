'use client';

import { ImageIcon } from 'lucide-react';
import { useState } from 'react';

import { ErrorMessage } from '@/components/tools/error-message';
import { FileOrderList } from '@/components/tools/file-order-list';
import { FilePicker } from '@/components/tools/file-picker';
import { type PdfOutput, PdfResult } from '@/components/tools/pdf-result';
import { ToolPage } from '@/components/tools/tool-page';
import { Working } from '@/components/tools/working';
import { Button } from '@/components/ui/button';

import { imagesToPdf } from './images-to-pdf';

export function PDFConvert() {
  const [files, setFiles] = useState<File[]>([]);
  const [output, setOutput] = useState<PdfOutput | null>(null);
  const [error, setError] = useState('');
  const [isWorking, setIsWorking] = useState(false);

  const changeFiles = (next: File[]) => {
    setFiles(next);
    setOutput(null);
    setError('');
  };

  const handleConvert = async () => {
    setOutput(null);
    setError('');
    setIsWorking(true);
    try {
      const { blob, pages, failed } = await imagesToPdf(files);

      if (blob) setOutput({ blob, pages, name: 'images.pdf' });
      if (failed.length > 0) {
        setError(`Could not read, so left out: ${failed.join(', ')}`);
      }
    } catch {
      setError('Could not make the PDF. Try fewer images.');
    }
    setIsWorking(false);
  };

  return (
    <ToolPage id="pdf-convert">
      <FilePicker
        accept={{ 'image/*': [] }}
        disabled={isWorking}
        icon={ImageIcon}
        label="Choose images"
        text={
          files.length > 0 ? 'Tap to add more images' : 'Tap to choose images'
        }
        onChoose={(chosen) => changeFiles([...files, ...chosen])}
      />
      {files.length > 0 && (
        <FileOrderList
          disabled={isWorking}
          files={files}
          onChange={changeFiles}
        />
      )}
      <Button
        className="w-full"
        isDisabled={files.length === 0 || isWorking}
        onClick={handleConvert}
      >
        {isWorking ? <Working /> : 'Make a PDF'}
      </Button>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {output && <PdfResult output={output} />}
    </ToolPage>
  );
}

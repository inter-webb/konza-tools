'use client';

import { FileText } from 'lucide-react';
import { useState } from 'react';

import { ErrorMessage } from '@/components/tools/error-message';
import { FileOrderList } from '@/components/tools/file-order-list';
import { FilePicker } from '@/components/tools/file-picker';
import { type PdfOutput, PdfResult } from '@/components/tools/pdf-result';
import { ToolPage } from '@/components/tools/tool-page';
import { Working } from '@/components/tools/working';
import { Button } from '@/components/ui/button';

import { mergePdfs, UnreadableFile } from './merge-pdfs';

export function PDFMerge() {
  const [files, setFiles] = useState<File[]>([]);
  const [output, setOutput] = useState<PdfOutput | null>(null);
  const [error, setError] = useState('');
  const [isWorking, setIsWorking] = useState(false);

  const changeFiles = (next: File[]) => {
    setFiles(next);
    setOutput(null);
    setError('');
  };

  const handleMerge = async () => {
    setOutput(null);
    setError('');
    setIsWorking(true);
    try {
      setOutput({ ...(await mergePdfs(files)), name: 'merged.pdf' });
    } catch (reason) {
      setError(
        reason instanceof UnreadableFile
          ? `Could not read ${reason.fileName}. It may be damaged or locked with a password. Remove it and try again.`
          : 'Could not join these files. Try fewer or smaller files.',
      );
    }
    setIsWorking(false);
  };

  return (
    <ToolPage id="pdf-merge">
      <FilePicker
        accept={{ 'application/pdf': ['.pdf'] }}
        disabled={isWorking}
        icon={FileText}
        label="Choose PDFs"
        text={files.length > 0 ? 'Tap to add more PDFs' : 'Tap to choose PDFs'}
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
        isDisabled={files.length < 2 || isWorking}
        onClick={handleMerge}
      >
        {isWorking ? <Working /> : 'Join into one PDF'}
      </Button>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {output && <PdfResult output={output} />}
    </ToolPage>
  );
}

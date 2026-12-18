'use client';

import { FileText } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { ErrorMessage } from '@/components/tools/error-message';
import { FilePicker } from '@/components/tools/file-picker';
import { type PdfOutput, PdfResult } from '@/components/tools/pdf-result';
import { ToolPage } from '@/components/tools/tool-page';
import { Working } from '@/components/tools/working';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import { countPages, parsePages, takePages } from './split-pdf';

export function PDFSplit() {
  const [source, setSource] = useState<{ file: File; pages: number } | null>(
    null,
  );
  const [wanted, setWanted] = useState('');
  const [output, setOutput] = useState<PdfOutput | null>(null);
  const [error, setError] = useState('');
  const [isWorking, setIsWorking] = useState(false);

  const handleChoose = async ([file]: File[]) => {
    setSource(null);
    setOutput(null);
    setError('');
    setWanted('');
    setIsWorking(true);
    try {
      setSource({ file, pages: await countPages(file) });
    } catch {
      setError(
        `Could not read ${file.name}. It may be damaged or locked with a password.`,
      );
    }
    setIsWorking(false);
  };

  const handleSplit = async (event: FormEvent) => {
    event.preventDefault();
    if (!source) return;
    setOutput(null);
    setError('');

    const pages = parsePages(wanted, source.pages);

    if (!pages) {
      setError(
        `Write pages from 1 to ${source.pages}, such as 1-3, 5. Put a comma between them.`,
      );

      return;
    }
    setIsWorking(true);
    try {
      setOutput({
        blob: await takePages(source.file, pages),
        name: source.file.name.replace(/(\.pdf)?$/i, '_pages.pdf'),
        pages: pages.length,
      });
    } catch {
      setError('Could not take these pages out. Try fewer pages.');
    }
    setIsWorking(false);
  };

  return (
    <ToolPage id="pdf-split">
      <FilePicker
        accept={{ 'application/pdf': ['.pdf'] }}
        disabled={isWorking}
        icon={FileText}
        label="Choose a PDF"
        multiple={false}
        chosen={source?.file.name}
        text={
          source
            ? `Pages: ${source.pages}. Tap to change`
            : 'Tap to choose a PDF'
        }
        onChoose={handleChoose}
      />
      {source && (
        <Card className="rounded-2xl p-4">
          <form className="space-y-4" onSubmit={handleSplit}>
            <Input
              required
              autoComplete="off"
              className="text-base"
              isDisabled={isWorking}
              label="Pages to keep"
              name="pages"
              placeholder="1-3, 5"
              value={wanted}
              onChange={(event) => setWanted(event.target.value)}
            />
            <Button className="w-full" isDisabled={isWorking} type="submit">
              {isWorking ? <Working /> : 'Take out these pages'}
            </Button>
          </form>
        </Card>
      )}
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {output && <PdfResult output={output} />}
    </ToolPage>
  );
}

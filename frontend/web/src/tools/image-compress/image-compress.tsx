'use client';

import { Download, ImageIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';

import { ToolPage } from '@/components/tools/tool-page';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { downloadUrl, formatFileSize } from '@/lib/files';

import {
  compressImage,
  type ImageFormat,
  outputFileName,
} from './compress-image';

type Result = { name: string; url: string; before: number; after: number };

const formats: { value: ImageFormat; label: string }[] = [
  { value: 'jpeg', label: 'JPEG' },
  { value: 'webp', label: 'WebP' },
  { value: 'png', label: 'PNG' },
];

export function ImageCompress() {
  const [files, setFiles] = useState<File[]>([]);
  const [format, setFormat] = useState<ImageFormat>('jpeg');
  const [quality, setQuality] = useState(80);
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

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    disabled: isWorking,
    onDrop: (accepted) => {
      clearResults();
      setFiles(accepted);
    },
  });

  const handleCompress = async () => {
    clearResults();
    setIsWorking(true);

    // One at a time, because phones run out of memory on several large photos
    for (const file of files) {
      try {
        const blob = await compressImage(file, format, quality);
        const url = URL.createObjectURL(blob);

        urls.current.push(url);
        setResults((previous) => [
          ...previous,
          {
            name: outputFileName(file.name, format),
            url,
            before: file.size,
            after: blob.size,
          },
        ]);
      } catch {
        setFailed((previous) => [...previous, file.name]);
      }
    }
    setIsWorking(false);
  };

  return (
    <ToolPage id="image-compress">
      <div
        {...getRootProps({
          className:
            'cursor-pointer rounded-2xl border-2 border-dashed border-gray-300 bg-white p-8 text-center',
        })}
      >
        <input {...getInputProps({ 'aria-label': 'Choose photos' })} />
        <ImageIcon className="mx-auto mb-3 h-10 w-10 text-gray-400" />
        <p className="font-medium text-gray-900">
          {files.length > 0
            ? `${files.length} chosen. Tap to change`
            : 'Tap to choose photos'}
        </p>
      </div>

      <Card className="space-y-6 rounded-2xl p-4">
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Save as</legend>
          <div className="grid grid-cols-3 gap-2">
            {formats.map(({ value, label }) => (
              <label
                key={value}
                className="flex h-12 cursor-pointer items-center justify-center rounded-lg border has-checked:border-purple-600 has-checked:bg-purple-50 has-focus-visible:ring-2"
              >
                <input
                  checked={format === value}
                  className="sr-only"
                  disabled={isWorking}
                  name="format"
                  type="radio"
                  value={value}
                  onChange={() => setFormat(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {format !== 'png' && (
          <label className="block text-sm font-medium">
            Quality: {quality}%
            <input
              className="mt-2 h-11 w-full accent-purple-600"
              disabled={isWorking}
              max={100}
              min={10}
              step={5}
              type="range"
              value={quality}
              onChange={(event) => setQuality(Number(event.target.value))}
            />
          </label>
        )}

        <Button
          className="w-full"
          isDisabled={files.length === 0 || isWorking}
          onClick={handleCompress}
        >
          {isWorking
            ? `Working... ${results.length + failed.length} of ${files.length}`
            : 'Make smaller'}
        </Button>
      </Card>

      {failed.length > 0 && (
        <p
          className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
          role="alert"
        >
          Could not process: {failed.join(', ')}
        </p>
      )}

      <ul aria-label="Results" className="space-y-3">
        {results.map((result) => (
          <li key={result.url}>
            <Card className="flex items-center gap-3 rounded-2xl p-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- local object URL */}
              <img
                alt=""
                className="h-14 w-14 rounded-lg object-cover"
                src={result.url}
              />
              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-medium">{result.name}</p>
                <p className="text-gray-600">
                  {formatFileSize(result.before)} to{' '}
                  {formatFileSize(result.after)}
                </p>
                {result.after >= result.before && (
                  <p className="text-amber-700">
                    Not smaller. Try JPEG or a lower quality.
                  </p>
                )}
              </div>
              <Button
                aria-label={`Download ${result.name}`}
                className="min-w-0"
                onClick={() => downloadUrl(result.url, result.name)}
              >
                <Download className="h-5 w-5" />
              </Button>
            </Card>
          </li>
        ))}
      </ul>
    </ToolPage>
  );
}

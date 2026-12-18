'use client';

import { useState } from 'react';

import { FormatPicker } from '@/components/tools/format-picker';
import { ImageTool } from '@/components/tools/image-tool';
import { type ImageFormat, imageName, MAX_SIDE } from '@/lib/images';

import { convertImage } from './convert-image';

const notes: Record<ImageFormat, string> = {
  jpeg: 'Opens everywhere. Clear backgrounds turn white.',
  webp: 'Small files for websites. Some older apps cannot open it.',
  png: 'Keeps clear backgrounds. Photos become large files.',
};

export function ImageConvert() {
  const [format, setFormat] = useState<ImageFormat>('jpeg');

  return (
    <ImageTool
      action="Convert"
      id="image-convert"
      process={async (file) => ({
        name: imageName(file.name, format),
        blob: await convertImage(file, format),
      })}
    >
      <FormatPicker value={format} onChange={setFormat} />
      <p className="text-sm text-gray-600">
        {notes[format]} Pictures over {MAX_SIDE} pixels wide or high are made
        smaller to fit.
      </p>
    </ImageTool>
  );
}

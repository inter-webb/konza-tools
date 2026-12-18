'use client';

import { useState } from 'react';

import { FormatPicker } from '@/components/tools/format-picker';
import { ImageTool } from '@/components/tools/image-tool';
import { type ImageFormat, imageName } from '@/lib/images';

import { compressImage } from './compress-image';

export function ImageCompress() {
  const [format, setFormat] = useState<ImageFormat>('jpeg');
  const [quality, setQuality] = useState(80);

  return (
    <ImageTool
      action="Make smaller"
      id="image-compress"
      showSaving
      process={async (file) => ({
        name: imageName(file.name, format, '_compressed'),
        blob: await compressImage(file, format, quality),
      })}
    >
      <FormatPicker value={format} onChange={setFormat} />
      {format !== 'png' && (
        <label className="block text-sm font-medium">
          Quality: {quality}%
          <input
            className="mt-2 h-11 w-full accent-accent"
            max={100}
            min={10}
            step={5}
            type="range"
            value={quality}
            onChange={(event) => setQuality(Number(event.target.value))}
          />
        </label>
      )}
    </ImageTool>
  );
}

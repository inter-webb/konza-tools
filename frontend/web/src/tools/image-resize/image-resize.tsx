'use client';

import { useState } from 'react';

import { ImageTool } from '@/components/tools/image-tool';
import { Input } from '@/components/ui/input';
import { imageName, MAX_SIDE } from '@/lib/images';

import { readSize, resizeImage } from './resize-image';

export function ImageResize() {
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const size = readSize(width, height);

  return (
    <ImageTool
      action="Resize"
      id="image-resize"
      isReady={size !== null}
      process={async (file) => {
        const blob = await resizeImage(file, size!);

        return {
          name: imageName(
            file.name,
            blob.type.replace('image/', ''),
            '_resized',
          ),
          blob,
        };
      }}
    >
      <div className="grid grid-cols-2 gap-3">
        <Input
          autoComplete="off"
          className="text-base"
          inputMode="numeric"
          label="Width in pixels"
          name="width"
          placeholder="800"
          value={width}
          onChange={(event) => setWidth(event.target.value)}
        />
        <Input
          autoComplete="off"
          className="text-base"
          inputMode="numeric"
          label="Height in pixels"
          name="height"
          placeholder="600"
          value={height}
          onChange={(event) => setHeight(event.target.value)}
        />
      </div>
      <p className="text-sm text-gray-600">
        {size?.width && size.height
          ? 'You get exactly this size. Edges that do not fit are cut off.'
          : `Fill in one side to keep the shape, or both for an exact size. Up to ${MAX_SIDE}.`}
      </p>
    </ImageTool>
  );
}

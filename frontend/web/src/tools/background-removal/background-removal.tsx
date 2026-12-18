'use client';

import { useEffect, useState } from 'react';

import { ChoicePicker } from '@/components/tools/choice-picker';
import { ImageTool } from '@/components/tools/image-tool';
import { imageName } from '@/lib/images';

import { type Background, cutOut, stop } from './cut-out';

export function BackgroundRemoval() {
  const [background, setBackground] = useState<Background>('clear');

  useEffect(() => stop, []);

  return (
    <ImageTool
      action="Remove background"
      advice="Check your connection, or try a photo with one clear subject."
      id="background-removal"
      process={async (file) => ({
        name: imageName(
          file.name,
          background === 'white' ? 'jpeg' : 'png',
          '_cut',
        ),
        blob: await cutOut(file, background),
      })}
      showPreview
    >
      <ChoicePicker
        legend="New background"
        name="background"
        options={[
          { value: 'clear', label: 'Clear' },
          { value: 'white', label: 'White' },
        ]}
        value={background}
        onChange={setBackground}
      />
      <p className="text-sm text-gray-600">
        Works best with one person or thing that stands out. Thin parts and
        loose hair can get lost.
      </p>
      <p className="text-sm text-gray-600">
        The first time, your phone downloads the remover: about 8 MB of data.
        Your photos stay on your phone.
      </p>
    </ImageTool>
  );
}

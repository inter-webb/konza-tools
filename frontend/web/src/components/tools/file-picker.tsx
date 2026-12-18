'use client';

import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';

import { ErrorMessage } from '@/components/tools/error-message';
import { cn } from '@/lib/utils';

/** The large box where the user chooses files. */
export function FilePicker({
  icon: Icon,
  label,
  text,
  accept,
  multiple = true,
  disabled,
  onChoose,
}: {
  icon: LucideIcon;
  /** What to choose, such as "Choose photos". */
  label: string;
  text: string;
  accept: Record<string, string[]>;
  multiple?: boolean;
  disabled?: boolean;
  onChoose: (files: File[]) => void;
}) {
  const [refused, setRefused] = useState('');
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept,
    multiple,
    disabled,
    onDrop: (files, rejections) => {
      if (
        rejections.some(({ errors }) => errors[0].code === 'too-many-files')
      ) {
        setRefused('Choose one file at a time.');
      } else if (rejections.length > 0) {
        const names = rejections.map(({ file }) => file.name).join(', ');

        setRefused(`This tool cannot use ${names}. ${label} instead.`);
      } else {
        setRefused('');
      }
      if (files.length > 0) onChoose(files);
    },
  });

  return (
    <div className="space-y-3">
      <div
        {...getRootProps({
          role: 'button',
          'aria-disabled': disabled,
          className: cn(
            'group cursor-pointer rounded-2xl border-2 border-dashed border-control bg-white px-6 py-8 text-center transition-[background-color,border-color,transform] duration-200 outline-none hover:border-accent hover:bg-field-green/40 focus-visible:ring-3 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.99]',
            isDragActive && 'border-accent bg-field-green',
            disabled && 'pointer-events-none opacity-60',
          ),
        })}
      >
        <input {...getInputProps({ 'aria-label': label })} />
        <Icon
          aria-hidden
          className={cn(
            'mx-auto mb-3 size-10 text-accent transition-transform duration-300 ease-out-strong group-hover:-translate-y-1',
            isDragActive && '-translate-y-1 scale-110',
          )}
        />
        <p className="font-semibold wrap-anywhere text-gray-900">{text}</p>
      </div>
      {refused && <ErrorMessage>{refused}</ErrorMessage>}
    </div>
  );
}

import { ChoicePicker } from '@/components/tools/choice-picker';
import type { ImageFormat } from '@/lib/images';

const formats: { value: ImageFormat; label: string }[] = [
  { value: 'jpeg', label: 'JPEG' },
  { value: 'webp', label: 'WebP' },
  { value: 'png', label: 'PNG' },
];

export function FormatPicker({
  value,
  onChange,
}: {
  value: ImageFormat;
  onChange: (format: ImageFormat) => void;
}) {
  return (
    <ChoicePicker
      legend="Save as"
      name="format"
      options={formats}
      value={value}
      onChange={onChange}
    />
  );
}

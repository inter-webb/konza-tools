import type { ImageFormat } from '@/lib/images';

const formats: { value: ImageFormat; label: string }[] = [
  { value: 'jpeg', label: 'JPEG' },
  { value: 'webp', label: 'WebP' },
  { value: 'png', label: 'PNG' },
];

export function FormatPicker({
  value: chosen,
  onChange,
}: {
  value: ImageFormat;
  onChange: (format: ImageFormat) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">Save as</legend>
      <div className="grid grid-cols-3 gap-2">
        {formats.map(({ value, label }) => (
          <label
            key={value}
            className="flex h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-control font-medium transition-colors hover:bg-gray-100 has-checked:border-accent has-checked:bg-field-green has-checked:font-semibold has-focus-visible:ring-3 has-focus-visible:ring-accent/40"
          >
            <input
              checked={chosen === value}
              className="sr-only"
              name="format"
              type="radio"
              value={value}
              onChange={() => onChange(value)}
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

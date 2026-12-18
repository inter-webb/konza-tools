import type { ComponentProps } from 'react';

/** A box for longer text. Its name is also its id. */
export function Textarea({
  label,
  name,
  ...props
}: ComponentProps<'textarea'> & { label: string; name: string }) {
  return (
    <div>
      <label
        className="mb-0.5 block pl-1 text-sm font-medium text-gray-700"
        htmlFor={name}
      >
        {label}
        {props.required && <span className="font-bold text-red-800"> *</span>}
      </label>
      <textarea
        className="block w-full rounded-xl border-2 border-control bg-white px-3 py-2 text-base text-gray-900 caret-accent placeholder:text-gray-500 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-hidden"
        id={name}
        name={name}
        rows={3}
        {...props}
      />
    </div>
  );
}

/** A row of options, one of which is chosen. */
export function ChoicePicker<Value extends string>({
  legend,
  name,
  options,
  value: chosen,
  onChange,
}: {
  legend: string;
  name: string;
  options: { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-2">
        {options.map(({ value, label }) => (
          <label
            key={value}
            className="flex h-12 cursor-pointer items-center justify-center rounded-full border-2 border-control bg-white font-semibold transition-colors hover:bg-gray-100 has-checked:border-gray-900 has-checked:bg-gray-900 has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-accent has-focus-visible:ring-offset-2"
          >
            <input
              checked={chosen === value}
              className="sr-only"
              name={name}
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

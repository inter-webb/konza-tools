/**
 * A file name on one line. A long one is cut in the middle, because names from
 * WhatsApp differ only at the end.
 */
export function ShortName({ children: name }: { children: string }) {
  const letters = [...name];
  const start = letters.slice(0, -24).join('');

  return (
    <span
      aria-label={name}
      className="flex text-sm font-normal whitespace-pre"
      role="img"
    >
      {start && <span className="min-w-6 shrink-999 truncate">{start}</span>}
      {/* Too long even so: this part loses its beginning, never its end */}
      <span className="flex min-w-0 justify-end overflow-hidden">
        {letters.slice(-24).join('')}
      </span>
    </span>
  );
}

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const Progress = forwardRef<HTMLDivElement, { value: number; color?: string; className?: string }>(
  ({ value, color = 'blue-500', className }, ref) => (
    <div ref={ref} className={cn("h-2 w-full rounded-full bg-gray-200", className)}>
      <div
        className={`h-2 rounded-full bg-gradient-to-r bg-${color}`}
        style={{ width: value + '%' }}
      />
    </div>
  ),
);

Progress.displayName = 'Progress';

export default Progress;
export { Progress };

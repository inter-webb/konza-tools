'use client';

import { type PropsWithChildren, useEffect, useRef } from 'react';

/** Says the work is done. Brings itself into view, and focus has it read out. */
export function ResultHeading({ children }: PropsWithChildren) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <h2
      ref={heading}
      className="animate-rise scroll-mt-20 text-xl leading-tight font-bold text-gray-900 outline-none sm:text-2xl lg:scroll-mt-8"
      tabIndex={-1}
    >
      {children}
    </h2>
  );
}

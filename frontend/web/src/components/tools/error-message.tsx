'use client';

import { type PropsWithChildren, useLayoutEffect, useRef } from 'react';

export function ErrorMessage({ children }: PropsWithChildren) {
  const box = useRef<HTMLParagraphElement>(null);

  // On a phone the message is often below the screen. A layout effect, so that
  // a ResultHeading shown at the same time scrolls last and wins
  useLayoutEffect(() => {
    box.current?.scrollIntoView({ block: 'nearest' });
  }, []);

  return (
    <p
      ref={box}
      className="animate-rise scroll-m-20 rounded-xl bg-red-50 p-4 text-sm font-medium wrap-anywhere text-red-800"
      role="alert"
    >
      {children}
    </p>
  );
}

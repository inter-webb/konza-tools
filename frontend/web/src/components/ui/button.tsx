'use client';
import {
  type ButtonVariants,
  buttonVariants,
} from '@heroui/styles/components/button';
import { LoaderCircle, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type ButtonProps = Omit<ComponentProps<'button'>, 'disabled'> & {
  size?: ButtonVariants['size'];
  variant?: ButtonVariants['variant'];
  isDisabled?: boolean;
  isPending?: boolean;
  loadingText?: string;
  /** Icon for the round end. For a step that opens, takes or gives something. */
  end?: LucideIcon;
  /** Renders a Next.js link styled as a button. */
  href?: string;
};

export function Button({
  children,
  loadingText,
  size = 'lg',
  variant = 'primary',
  className,
  end: End,
  href,
  isDisabled,
  isPending,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(
    buttonVariants({ size, variant }),
    // 44px high at every width, so it can be tapped on a tablet too
    'h-auto min-h-11 min-w-max rounded-4xl font-semibold md:h-auto',
    variant === 'primary' && 'min-h-12 bg-gray-900 hover:bg-gray-700',
    variant === 'outline' && 'border-2 border-control bg-white',
    End && 'group min-h-14 justify-between gap-4 py-1.5 pr-1.5 pl-6 text-left',
    className,
  );

  const round = End && (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-gray-900 transition-transform group-hover:translate-x-0.5">
      <End aria-hidden className="size-5" />
    </span>
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
        {round}
      </Link>
    );
  }

  return (
    // A native button: the HeroUI one brings a large library to every page
    <button
      className={classes}
      disabled={isDisabled || isPending}
      type={type}
      {...props}
    >
      {isPending && <LoaderCircle aria-hidden className="animate-spin" />}
      {isPending ? (loadingText ?? children) : children}
      {round}
    </button>
  );
}

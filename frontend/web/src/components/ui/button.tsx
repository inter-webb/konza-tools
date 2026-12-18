'use client';
import {
  type ButtonVariants,
  buttonVariants,
} from '@heroui/styles/components/button';
import { LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type ButtonProps = Omit<ComponentProps<'button'>, 'disabled'> & {
  size?: ButtonVariants['size'];
  variant?: ButtonVariants['variant'];
  isDisabled?: boolean;
  isPending?: boolean;
  loadingText?: string;
  /** Renders a Next.js link styled as a button. */
  href?: string;
};

export function Button({
  children,
  loadingText,
  size = 'lg',
  variant = 'primary',
  className,
  href,
  isDisabled,
  isPending,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(
    buttonVariants({ size, variant }),
    // 44px high at every width, so it can be tapped on a tablet too
    'h-auto min-h-11 min-w-max rounded-xl font-semibold md:h-auto',
    variant === 'outline' && 'border-2 border-control bg-white',
    className,
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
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
    </button>
  );
}

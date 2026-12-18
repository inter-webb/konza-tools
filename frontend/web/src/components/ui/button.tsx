'use client';
import {
  Button as HeroButton,
  ButtonProps as HeroButtonProps,
  Spinner,
  buttonVariants,
} from '@heroui/react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type ButtonProps = Omit<HeroButtonProps, 'children' | 'className'> & {
  children?: ReactNode;
  className?: string;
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
  ...props
}: ButtonProps) {
  const classes = cn(
    // 44px high at every width, so it can be tapped on a tablet too
    'h-auto min-h-11 min-w-max rounded-xl font-semibold md:h-auto',
    className,
  );

  if (href) {
    return (
      <Link
        className={cn(buttonVariants({ size, variant }), classes)}
        href={href}
      >
        {children}
      </Link>
    );
  }

  return (
    <HeroButton className={classes} size={size} variant={variant} {...props}>
      {props.isPending && <Spinner color="current" size="sm" />}
      {props.isPending ? (loadingText ?? children) : children}
    </HeroButton>
  );
}

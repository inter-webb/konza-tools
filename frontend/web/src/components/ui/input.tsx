'use client';
import * as React from 'react';

import { cn } from '@/lib/utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  errorText?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  classNames?: {
    wrapper?: string;
    input?: string;
    label?: string;
    errorText?: string;
  };
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      label,
      name,
      classNames,
      error,
      maxLength,
      max,
      min,
      isInvalid = false,
      isDisabled,
      errorText = '',
      ...props
    },
    ref,
  ) => {
    return (
      <div
        className={cn('flex w-full flex-col', classNames?.wrapper, {
          'cursor-not-allowed opacity-50': isDisabled,
        })}
      >
        {label && (
          <label
            className={cn(
              'pl-1 text-sm font-medium text-nowrap text-gray-700 mb-0.5',
              {
                'text-red-800': isInvalid,
                'opacity-50': isDisabled || props?.disabled,
              },
            )}
            htmlFor={name}
          >
            {label}{' '}
            {props?.required && (
              <span className="font-bold text-red-800"> *</span>
            )}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'flex h-12 w-full rounded-xl border-2 border-control bg-white px-3 py-2 text-base text-gray-900 caret-accent transition-colors placeholder:text-gray-500 focus:outline-hidden focus:ring-2 focus:ring-accent/30 focus:border-accent disabled:cursor-not-allowed disabled:opacity-50',
            {
              'border-red-500 focus:border-red-500/70 focus-visible:ring-red-500/30':
                isInvalid,
            },
            className,
            classNames?.input,
          )}
          disabled={isDisabled || props?.disabled}
          id={name}
          max={max}
          maxLength={maxLength}
          min={min}
          name={name}
          type={type}
          {...props}
        />
        {errorText && isInvalid && (
          <span
            className={cn(
              'mt-1 ml-1 text-sm text-red-800',
              classNames?.errorText,
            )}
          >
            {errorText}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

export { Input };

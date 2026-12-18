'use client';
import {
  Description,
  FieldError,
  InputGroup,
  Label,
  TextField,
} from '@heroui/react';
import * as React from 'react';

import { cn } from '@/lib/utils';

type InputProps = React.ComponentPropsWithRef<'input'> & {
  label?: string;
  errorText?: string;
  isDisabled?: boolean;
  isInvalid?: boolean;
  endContent?: React.ReactNode;
  description?: string;
};

export function Input({
  className,
  label,
  id,
  name,
  required,
  disabled,
  isDisabled,
  isInvalid = false,
  errorText,
  endContent,
  description,
  ...props
}: InputProps) {
  return (
    <TextField
      fullWidth
      className={cn('min-w-0', className)}
      id={id ?? name}
      isDisabled={isDisabled || disabled}
      isInvalid={isInvalid}
      isRequired={required}
      name={name}
    >
      {label && <Label>{label}</Label>}
      <InputGroup fullWidth className="min-w-0 border border-border">
        <InputGroup.Input className="min-w-0" {...props} />
        {endContent && <InputGroup.Suffix>{endContent}</InputGroup.Suffix>}
      </InputGroup>
      {description && <Description>{description}</Description>}
      {/* Without our own message, FieldError shows the browser's validation text. */}
      <FieldError>{isInvalid ? errorText : undefined}</FieldError>
    </TextField>
  );
}

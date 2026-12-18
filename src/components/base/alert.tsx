import { Alert } from '@heroui/react';
import type { ReactNode } from 'react';

export default function CustomAlert({
  title,
  children,
  status = 'default',
  className,
}: {
  title: string;
  children: ReactNode;
  status?: 'default' | 'accent' | 'success' | 'warning' | 'danger';
  className?: string;
}) {
  return (
    <Alert className={className} status={status}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        <Alert.Description>{children}</Alert.Description>
      </Alert.Content>
    </Alert>
  );
}

import type { ReactNode } from 'react';

export interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className = '' }: BadgeProps) {
  return <span className={className}>{children}</span>;
}

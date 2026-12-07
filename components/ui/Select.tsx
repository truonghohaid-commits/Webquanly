import type { SelectHTMLAttributes } from 'react';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

export function Select({ children, className = '', ...props }: SelectProps) {
  return (
    <select className={className} {...props}>
      {children}
    </select>
  );
}

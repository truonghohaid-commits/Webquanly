'use client';

import type { ReactNode } from 'react';

export interface ModalDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function ModalDrawer({ open, onClose, title, children }: ModalDrawerProps) {
  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true">
      <div>
        {title && <h2>{title}</h2>}
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
      <div>{children}</div>
    </div>
  );
}

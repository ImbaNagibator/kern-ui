'use client';

import { useEffect, type RefObject } from 'react';

export type DismissReason = 'escape' | 'outside';

export interface UseDismissOptions {
  open: boolean;
  onDismiss: (reason: DismissReason) => void;
  /** Elements that count as "inside" — clicks in any of them do not dismiss. */
  refs: Array<RefObject<HTMLElement | null>>;
  /** Close on the Escape key. @default true */
  closeOnEscape?: boolean;
  /** Close when the pointer goes down outside every element in `refs`. @default true */
  closeOnPointerDown?: boolean;
}

/**
 * Closes an overlay on Escape or on a pointer press outside its elements.
 * Listeners only attach while the overlay is open.
 */
export function useDismiss({
  open,
  onDismiss,
  refs,
  closeOnEscape = true,
  closeOnPointerDown = true,
}: UseDismissOptions): void {
  useEffect(() => {
    if (!open || typeof document === 'undefined') return;

    const handlePointerDown = (event: Event) => {
      if (!closeOnPointerDown) return;
      const target = event.target as Node | null;
      if (!target) return;
      for (const ref of refs) {
        if (ref.current?.contains(target)) return;
      }
      onDismiss('outside');
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!closeOnEscape || event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      onDismiss('escape');
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onDismiss, refs, closeOnEscape, closeOnPointerDown]);
}

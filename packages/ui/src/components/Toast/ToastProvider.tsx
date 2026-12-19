'use client';

import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { Portal } from '../../primitives/Portal';
import { ToastCard } from './ToastCard';
import {
  ToastContext,
  type ToastContextValue,
  type ToastItem,
  type ToastOptions,
  type ToastPosition,
} from './context';

export interface ToastProviderProps {
  /** Corner of the viewport where toasts stack. @default 'bottom-right' */
  position?: ToastPosition;
  /** Maximum number of toasts kept on screen; the oldest are dropped first. @default 4 */
  maxToasts?: number;
  /** Accessible label for the dismiss button on each toast. @default 'Close notification' */
  closeLabel?: string;
  /** Your application tree; toasts render in a portal above it. */
  children: ReactNode;
}

/**
 * ToastProvider renders an imperative toast queue: call `useToast().toast`
 * from any child to show a message in the viewport. Toasts stack in a portal,
 * auto-dismiss after `duration` (paused on hover and focus), support an action
 * and a close button, and announce themselves through `role="status"` or
 * `role="alert"` for danger toasts.
 */
export function ToastProvider({
  position = 'bottom-right',
  maxToasts = 4,
  closeLabel = 'Close notification',
  children,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const toast = useCallback(
    (options: ToastOptions): string => {
      idRef.current += 1;
      const id = String(idRef.current);
      setToasts((current) => {
        const next = [...current, { ...options, id }];
        return maxToasts > 0 ? next.slice(-maxToasts) : next;
      });
      return id;
    },
    [maxToasts],
  );

  const dismiss = useCallback((id?: string) => {
    if (id === undefined) {
      setToasts([]);
    } else {
      setToasts((current) => current.filter((item) => item.id !== id));
    }
  }, []);

  const context = useMemo<ToastContextValue>(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={context}>
      {children}
      {toasts.length > 0 ? (
        <Portal>
          <div className="kern-toast-viewport" data-position={position}>
            {toasts.map((item) => (
              <ToastCard key={item.id} item={item} closeLabel={closeLabel} onDismiss={dismiss} />
            ))}
          </div>
        </Portal>
      ) : null}
    </ToastContext.Provider>
  );
}

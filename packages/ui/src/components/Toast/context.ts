import { createContext, useContext, type ReactNode } from 'react';

export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type ToastPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface ToastAction {
  /** Label of the action button. */
  label: string;
  /** Called when the action is pressed. The toast is dismissed afterwards. */
  onClick: () => void;
}

export interface ToastOptions {
  /** Main message of the toast. */
  title: ReactNode;
  /** Optional supporting text shown below the title. */
  description?: ReactNode;
  /** Semantic tone that colours the accent edge. @default 'neutral' */
  tone?: ToastTone;
  /** Milliseconds before the toast dismisses itself. Pass 0 to keep it until dismissed. @default 5000 */
  duration?: number;
  /** Optional action button rendered inside the toast. */
  action?: ToastAction;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  /** Show a toast and return its id. */
  toast: (options: ToastOptions) => string;
  /** Dismiss one toast by id, or every toast when called without an id. */
  dismiss: (id?: string) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

/** Access the toast queue from any component rendered inside `ToastProvider`. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error('Kern UI: useToast must be used inside <ToastProvider>.');
  return context;
}

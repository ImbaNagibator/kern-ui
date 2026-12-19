'use client';

import { forwardRef, type ButtonHTMLAttributes, type MouseEvent } from 'react';
import { Slot } from '../../primitives/Slot';
import { useToast, type ToastOptions } from './context';

export interface ToastTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Toast options passed to `toast()` when the trigger is activated. */
  toast: ToastOptions;
  /** Render the single child element instead of a `<button>`, merging trigger props and ref into it. */
  asChild?: boolean;
}

/**
 * ToastTrigger is a declarative button that shows a toast on click. It uses the
 * surrounding `ToastProvider`, supports `asChild` and forwards its ref.
 */
export const ToastTrigger = forwardRef<HTMLButtonElement, ToastTriggerProps>(function ToastTrigger(
  { toast: toastOptions, asChild = false, onClick, type, children, ...rest },
  ref,
) {
  const { toast } = useToast();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    toast(toastOptions);
  };

  if (asChild) {
    return (
      <Slot ref={ref} {...rest} onClick={handleClick}>
        {children}
      </Slot>
    );
  }

  return (
    <button ref={ref} type={type ?? 'button'} {...rest} onClick={handleClick}>
      {children}
    </button>
  );
});

ToastTrigger.displayName = 'ToastTrigger';

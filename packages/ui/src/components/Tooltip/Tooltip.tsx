'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  type ButtonHTMLAttributes,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { Portal } from '../../primitives/Portal';
import { Slot } from '../../primitives/Slot';
import type { Placement } from '../../primitives/floating';
import { useDismiss } from '../../primitives/useDismiss';
import { useFloating } from '../../primitives/useFloating';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import { TooltipContext, useTooltipContext, type TooltipContextValue } from './context';

export interface TooltipProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for an uncontrolled tooltip. @default false */
  defaultOpen?: boolean;
  /** Called with the next open state whenever the tooltip shows or hides. */
  onOpenChange?: (open: boolean) => void;
  /** Milliseconds to wait after hover before showing. Focus opens immediately. @default 300 */
  delayDuration?: number;
  /** Milliseconds to wait after the pointer leaves before hiding. @default 100 */
  closeDelay?: number;
  /** Preferred placement of the tooltip relative to the trigger. @default 'top' */
  placement?: Placement;
  /** Gap between the trigger and the tooltip in pixels. @default 6 */
  offset?: number;
  /** `TooltipTrigger` and `TooltipContent` elements. */
  children: ReactNode;
}

/**
 * Tooltip shows a short, non-interactive hint on hover or keyboard focus. It
 * exposes the hint through `aria-describedby`, opens after a short delay on
 * hover, immediately on focus, and closes on Escape, blur or pointer leave.
 */
export function Tooltip({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  delayDuration = 300,
  closeDelay = 100,
  placement = 'top',
  offset = 6,
  children,
}: TooltipProps) {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const baseId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);

  const cancelTimers = useCallback(() => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  }, []);

  const show = useCallback(
    (immediate = false) => {
      if (open) return;
      cancelTimers();
      if (immediate || delayDuration <= 0) {
        setOpen(true);
      } else {
        openTimer.current = window.setTimeout(() => setOpen(true), delayDuration);
      }
    },
    [open, cancelTimers, delayDuration, setOpen],
  );

  const hide = useCallback(
    (immediate = false) => {
      cancelTimers();
      if (!open) return;
      if (immediate || closeDelay <= 0) {
        setOpen(false);
      } else {
        closeTimer.current = window.setTimeout(() => setOpen(false), closeDelay);
      }
    },
    [open, cancelTimers, closeDelay, setOpen],
  );

  useEffect(() => cancelTimers, [cancelTimers]);

  const context = useMemo<TooltipContextValue>(
    () => ({
      open,
      show,
      hide,
      cancelTimers,
      triggerRef,
      contentId: `${baseId}-tooltip`,
      placement,
      offset,
    }),
    [open, show, hide, cancelTimers, baseId, placement, offset],
  );

  return <TooltipContext.Provider value={context}>{children}</TooltipContext.Provider>;
}

export interface TooltipTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the single child element instead of a `<button>`, merging trigger props and ref into it. */
  asChild?: boolean;
}

export const TooltipTrigger = forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  function TooltipTrigger(
    {
      asChild = false,
      onPointerEnter,
      onPointerLeave,
      onFocus,
      onBlur,
      onKeyDown,
      'aria-describedby': ariaDescribedBy,
      type,
      children,
      ...rest
    },
    ref,
  ) {
    const context = useTooltipContext('TooltipTrigger');

    const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
      onPointerEnter?.(event);
      if (event.pointerType === 'touch') return;
      context.show();
    };

    const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(event);
      context.hide();
    };

    const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
      onFocus?.(event);
      context.show(true);
    };

    const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
      onBlur?.(event);
      context.hide(true);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.key === 'Escape' && context.open) {
        event.preventDefault();
        context.hide(true);
      }
    };

    const sharedProps = {
      ...rest,
      'aria-describedby':
        cx(ariaDescribedBy, context.open ? context.contentId : undefined) || undefined,
      onPointerEnter: handlePointerEnter,
      onPointerLeave: handlePointerLeave,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onKeyDown: handleKeyDown,
    };

    if (asChild) {
      return (
        <Slot ref={composeRefs(ref, context.triggerRef)} {...sharedProps}>
          {children}
        </Slot>
      );
    }

    return (
      <button ref={composeRefs(ref, context.triggerRef)} type={type ?? 'button'} {...sharedProps}>
        {children}
      </button>
    );
  },
);

TooltipTrigger.displayName = 'TooltipTrigger';

export interface TooltipContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Close the tooltip on Escape. @default true */
  closeOnEscape?: boolean;
}

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  function TooltipContent(
    { className, children, closeOnEscape = true, onPointerEnter, onPointerLeave, ...rest },
    ref,
  ) {
    const context = useTooltipContext('TooltipContent');
    const { setFloating, floatingRef, styles } = useFloating(context.triggerRef, {
      open: context.open,
      placement: context.placement,
      offset: context.offset,
    });

    const dismissRefs = useMemo(
      () => [context.triggerRef, floatingRef],
      [context.triggerRef, floatingRef],
    );

    const handleDismiss = useCallback(() => {
      context.hide(true);
    }, [context]);

    useDismiss({
      open: context.open,
      onDismiss: handleDismiss,
      refs: dismissRefs,
      closeOnEscape,
      closeOnPointerDown: false,
    });

    const mergedRef = useMemo(() => composeRefs(ref, setFloating), [ref, setFloating]);

    if (!context.open) return null;

    return (
      <Portal>
        <div
          {...rest}
          ref={mergedRef}
          id={context.contentId}
          role="tooltip"
          className={cx('kern-tooltip', className)}
          style={{ ...styles, ...rest.style }}
          onPointerEnter={(event) => {
            onPointerEnter?.(event);
            context.cancelTimers();
          }}
          onPointerLeave={(event) => {
            onPointerLeave?.(event);
            context.hide();
          }}
        >
          {children}
        </div>
      </Portal>
    );
  },
);

TooltipContent.displayName = 'TooltipContent';

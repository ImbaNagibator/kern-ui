'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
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
import { PopoverContext, usePopoverContext, type PopoverContextValue } from './context';

export interface PopoverProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for an uncontrolled popover. @default false */
  defaultOpen?: boolean;
  /** Called with the next open state whenever the popover opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement of the content relative to the trigger. @default 'bottom' */
  placement?: Placement;
  /** Gap between the trigger and the content in pixels. @default 8 */
  offset?: number;
  /** Minimum gap kept between the content and the viewport edges in pixels. @default 8 */
  padding?: number;
  /** `PopoverTrigger` and `PopoverContent` elements. */
  children: ReactNode;
}

/**
 * Popover shows rich interactive content in a floating panel anchored to a
 * trigger. It composes `PopoverTrigger` and `PopoverContent`; the panel is
 * rendered in a portal, flips and shifts to stay in the viewport, closes on
 * outside clicks and Escape, and returns focus to the trigger on Escape.
 */
export function Popover({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom',
  offset = 8,
  padding = 8,
  children,
}: PopoverProps) {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const baseId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const context = useMemo<PopoverContextValue>(
    () => ({
      open,
      setOpen,
      triggerRef,
      triggerId: `${baseId}-trigger`,
      contentId: `${baseId}-content`,
      placement,
      offset,
      padding,
    }),
    [open, setOpen, baseId, placement, offset, padding],
  );

  return <PopoverContext.Provider value={context}>{children}</PopoverContext.Provider>;
}

export interface PopoverTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the single child element instead of a `<button>`, merging trigger props and ref into it. */
  asChild?: boolean;
}

export const PopoverTrigger = forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  function PopoverTrigger({ asChild = false, onClick, id, type, children, ...rest }, ref) {
    const context = usePopoverContext('PopoverTrigger');

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      context.setOpen(!context.open);
    };

    const sharedProps = {
      ...rest,
      id: id ?? context.triggerId,
      'aria-haspopup': 'dialog' as const,
      'aria-expanded': context.open,
      'aria-controls': context.open ? context.contentId : undefined,
      onClick: handleClick,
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

PopoverTrigger.displayName = 'PopoverTrigger';

export interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Close the popover when Escape is pressed. @default true */
  closeOnEscape?: boolean;
  /** Close the popover when the pointer goes down outside the trigger and content. @default true */
  closeOnOutsideClick?: boolean;
}

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent(
    { className, children, closeOnEscape = true, closeOnOutsideClick = true, ...rest },
    ref,
  ) {
    const context = usePopoverContext('PopoverContent');
    const { setFloating, floatingRef, floatingElement, styles } = useFloating(context.triggerRef, {
      open: context.open,
      placement: context.placement,
      offset: context.offset,
      padding: context.padding,
    });

    const dismissRefs = useMemo(
      () => [context.triggerRef, floatingRef],
      [context.triggerRef, floatingRef],
    );

    const handleDismiss = useCallback(
      (reason: 'escape' | 'outside') => {
        context.setOpen(false);
        if (reason === 'escape') context.triggerRef.current?.focus();
      },
      [context],
    );

    useDismiss({
      open: context.open,
      onDismiss: handleDismiss,
      refs: dismissRefs,
      closeOnEscape,
      closeOnPointerDown: closeOnOutsideClick,
    });

    useEffect(() => {
      if (!context.open || !floatingElement) return;
      const target = floatingElement.querySelector<HTMLElement>(
        '[autofocus], a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (target) {
        target.focus();
      } else {
        if (!floatingElement.hasAttribute('tabindex'))
          floatingElement.setAttribute('tabindex', '-1');
        floatingElement.focus();
      }
    }, [context.open, floatingElement]);

    const mergedRef = useMemo(() => composeRefs(ref, setFloating), [ref, setFloating]);

    if (!context.open) return null;

    return (
      <Portal>
        <div
          {...rest}
          ref={mergedRef}
          id={context.contentId}
          role="dialog"
          className={cx('kern-popover', className)}
          style={{ ...styles, ...rest.style }}
        >
          {children}
        </div>
      </Portal>
    );
  },
);

PopoverContent.displayName = 'PopoverContent';

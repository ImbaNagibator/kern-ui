'use client';

import {
  forwardRef,
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Portal } from '../../primitives/Portal';
import { Slot } from '../../primitives/Slot';
import { useDismiss } from '../../primitives/useDismiss';
import { useFocusTrap } from '../../primitives/useFocusTrap';
import { useScrollLock } from '../../primitives/useScrollLock';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import { DialogContext, useDialogContext, type DialogContextValue } from './context';

export interface DialogProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for an uncontrolled dialog. @default false */
  defaultOpen?: boolean;
  /** Called with the next open state whenever the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** `DialogTrigger`, `DialogContent` and any other dialog parts. */
  children: ReactNode;
}

/**
 * Dialog is a modal window rendered in a portal above the page. It traps focus
 * inside the content, locks page scrolling, closes on Escape or an overlay
 * click, wires its title and description through ARIA and restores focus to the
 * trigger when closed.
 */
export function Dialog({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogProps) {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const baseId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const context = useMemo<DialogContextValue>(
    () => ({
      open,
      setOpen,
      triggerRef,
      triggerId: `${baseId}-trigger`,
      contentId: `${baseId}-content`,
      titleId: `${baseId}-title`,
      descriptionId: `${baseId}-description`,
    }),
    [open, setOpen, baseId],
  );

  return <DialogContext.Provider value={context}>{children}</DialogContext.Provider>;
}

export interface DialogTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the single child element instead of a `<button>`, merging trigger props and ref into it. */
  asChild?: boolean;
}

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger({ asChild = false, onClick, id, type, children, ...rest }, ref) {
    const context = useDialogContext('DialogTrigger');

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      context.setOpen(true);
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

DialogTrigger.displayName = 'DialogTrigger';

function CloseIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2.5 2.5l7 7m0-7l-7 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface DialogContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the built-in close button in the top-right corner. @default true */
  showCloseButton?: boolean;
  /** Accessible label for the built-in close button. @default 'Close' */
  closeLabel?: string;
  /** Close the dialog when Escape is pressed. @default true */
  closeOnEscape?: boolean;
  /** Close the dialog when the pointer goes down on the overlay/outside the content. @default true */
  closeOnOutsideClick?: boolean;
}

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  {
    className,
    children,
    showCloseButton = true,
    closeLabel = 'Close',
    closeOnEscape = true,
    closeOnOutsideClick = true,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const context = useDialogContext('DialogContent');
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [contentNode, setContentNode] = useState<HTMLDivElement | null>(null);
  const setContent = useCallback((node: HTMLDivElement | null) => {
    contentRef.current = node;
    setContentNode(node);
  }, []);

  const mergedRef = useMemo(() => composeRefs(ref, setContent), [ref, setContent]);
  const { open } = context;
  useFocusTrap(open && contentNode !== null, contentRef);
  useScrollLock(open);

  const dismissRefs = useMemo(() => [contentRef], []);
  const handleDismiss = useCallback(
    (reason: 'escape' | 'outside') => {
      context.setOpen(false);
      if (reason === 'escape') context.triggerRef.current?.focus();
    },
    [context],
  );

  useDismiss({
    open,
    onDismiss: handleDismiss,
    refs: dismissRefs,
    closeOnEscape,
    closeOnPointerDown: closeOnOutsideClick,
  });

  if (!open) return null;

  const labelledBy = ariaLabelledBy ?? (ariaLabel ? undefined : context.titleId);
  const describedBy = ariaDescribedBy ?? context.descriptionId;

  return (
    <Portal>
      <div className="kern-dialog__overlay" aria-hidden="true" data-state="open" />
      <div
        {...rest}
        ref={mergedRef}
        id={context.contentId}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={cx('kern-dialog', className)}
      >
        {children}
        {showCloseButton ? (
          <button
            type="button"
            className="kern-dialog__close"
            aria-label={closeLabel}
            onClick={() => context.setOpen(false)}
          >
            <CloseIcon />
          </button>
        ) : null}
      </div>
    </Portal>
  );
});

DialogContent.displayName = 'DialogContent';

export interface DialogCloseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the single child element instead of a `<button>`, merging close behaviour into it. */
  asChild?: boolean;
}

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(function DialogClose(
  { asChild = false, onClick, type, children, ...rest },
  ref,
) {
  const context = useDialogContext('DialogClose');

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    context.setOpen(false);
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

DialogClose.displayName = 'DialogClose';

export type DialogHeaderProps = HTMLAttributes<HTMLDivElement>;

export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(function DialogHeader(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx('kern-dialog__header', className)} {...rest} />;
});

DialogHeader.displayName = 'DialogHeader';

export type DialogFooterProps = HTMLAttributes<HTMLDivElement>;

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(function DialogFooter(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx('kern-dialog__footer', className)} {...rest} />;
});

DialogFooter.displayName = 'DialogFooter';

export type DialogTitleProps = HTMLAttributes<HTMLHeadingElement>;

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle(
  { className, ...rest },
  ref,
) {
  const context = useDialogContext('DialogTitle');
  return (
    <h2 ref={ref} id={context.titleId} className={cx('kern-dialog__title', className)} {...rest} />
  );
});

DialogTitle.displayName = 'DialogTitle';

export type DialogDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export const DialogDescription = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  function DialogDescription({ className, ...rest }, ref) {
    const context = useDialogContext('DialogDescription');
    return (
      <p
        ref={ref}
        id={context.descriptionId}
        className={cx('kern-dialog__description', className)}
        {...rest}
      />
    );
  },
);

DialogDescription.displayName = 'DialogDescription';

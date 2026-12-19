'use client';

import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Slot } from '../../primitives/Slot';
import { cx } from '../../utils/cx';
import { Spinner } from '../Spinner/Spinner';

export type ButtonVariant = 'solid' | 'soft' | 'outline' | 'ghost' | 'link' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. @default 'solid' */
  variant?: ButtonVariant;
  /** Control height, padding and font size. @default 'md' */
  size?: ButtonSize;
  /**
   * Render the single child element instead of a `<button>`, merging the
   * button's props, styles and behaviour into it. Handy for links that should
   * look like buttons. The child owns the content, so icon and spinner slots
   * are not injected in this mode.
   */
  asChild?: boolean;
  /**
   * Marks the action as in flight: shows a spinner, sets `aria-busy` and
   * blocks clicks. Native buttons are also disabled while loading.
   */
  loading?: boolean;
  /** Decorative icon rendered before the label. */
  leftIcon?: ReactNode;
  /** Decorative icon rendered after the label. */
  rightIcon?: ReactNode;
  /** Stretch the button to the width of its container. */
  fullWidth?: boolean;
}

const SPINNER_SIZE = { sm: 'sm', md: 'sm', lg: 'md' } as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'solid',
    size = 'md',
    asChild = false,
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    type = 'button',
    disabled = false,
    className,
    children,
    onClick,
    'aria-busy': ariaBusy,
    ...rest
  },
  ref,
) {
  const isInactive = disabled || loading;

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    onClick?.(event as MouseEvent<HTMLButtonElement>);
    if (event.defaultPrevented) return;
    // Native buttons are blocked by `disabled`; anchors rendered via asChild
    // still receive clicks, so the guard has to live here.
    if (isInactive) event.preventDefault();
  };

  const sharedProps = {
    className: cx('kern-button', className),
    'data-variant': variant,
    'data-size': size,
    'data-loading': loading || undefined,
    'data-full-width': fullWidth || undefined,
    'aria-busy': loading || ariaBusy || undefined,
  };

  if (asChild) {
    return (
      <Slot
        ref={ref}
        {...rest}
        {...sharedProps}
        aria-disabled={isInactive || undefined}
        onClick={handleClick}
      >
        {children}
      </Slot>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      {...rest}
      {...sharedProps}
      disabled={isInactive}
      onClick={handleClick}
    >
      {loading ? (
        <Spinner size={SPINNER_SIZE[size]} label={null} className="kern-button__spinner" />
      ) : leftIcon ? (
        <span className="kern-button__icon" aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      {children}
      {rightIcon ? (
        <span className="kern-button__icon" aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </button>
  );
});

Button.displayName = 'Button';

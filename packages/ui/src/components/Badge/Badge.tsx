'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
export type BadgeVariant = 'soft' | 'solid' | 'outline';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Semantic colour. @default 'neutral' */
  tone?: BadgeTone;
  /** Fill style. @default 'soft' */
  variant?: BadgeVariant;
  /** Badge height and font size. @default 'md' */
  size?: BadgeSize;
  /** Show a small status dot before the label. It inherits the tone colour. */
  dot?: boolean;
  /**
   * When provided, renders a remove button after the label — useful for filter
   * chips and multi-select values.
   */
  onRemove?: () => void;
  /** Accessible label for the remove button. @default 'Remove' */
  removeLabel?: string;
}

function RemoveIcon() {
  return (
    <svg viewBox="0 0 10 10" fill="none" aria-hidden="true" focusable="false">
      <path d="M2 2l6 6m0-6L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    tone = 'neutral',
    variant = 'soft',
    size = 'md',
    dot = false,
    onRemove,
    removeLabel = 'Remove',
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('kern-badge', className)}
      data-tone={tone}
      data-variant={variant}
      data-size={size}
      {...rest}
    >
      {dot ? <span className="kern-badge__dot" aria-hidden="true" /> : null}
      {children}
      {onRemove ? (
        <button
          type="button"
          className="kern-badge__remove"
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <RemoveIcon />
        </button>
      ) : null}
    </span>
  );
});

Badge.displayName = 'Badge';

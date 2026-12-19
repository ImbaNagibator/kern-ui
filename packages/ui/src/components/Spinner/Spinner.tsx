'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visual diameter of the indicator. @default 'md' */
  size?: SpinnerSize;
  /**
   * Text announced to assistive technology. Defaults to `Loading`. Pass `null`
   * when the spinner is purely decorative — for example next to a label that
   * already says what is happening.
   */
  label?: string | null;
}

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = 'md', label = 'Loading', className, ...rest },
  ref,
) {
  const isDecorative = label === null;

  return (
    <span
      ref={ref}
      role={isDecorative ? undefined : 'status'}
      aria-hidden={isDecorative ? true : undefined}
      data-size={size}
      className={cx('kern-spinner', className)}
      {...rest}
    >
      <svg
        className="kern-spinner__svg"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      {isDecorative ? null : <span className="kern-sr-only">{label}</span>}
    </span>
  );
});

Spinner.displayName = 'Spinner';

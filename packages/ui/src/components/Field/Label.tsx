'use client';

import { forwardRef, type LabelHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Adds a decorative asterisk and marks the field as required for assistive technology. */
  required?: boolean;
  children?: ReactNode;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { required = false, className, children, ...rest },
  ref,
) {
  return (
    <label ref={ref} className={cx('kern-label', className)} {...rest}>
      {children}
      {required ? (
        <span className="kern-label__required" aria-hidden="true">
          *
        </span>
      ) : null}
    </label>
  );
});

Label.displayName = 'Label';

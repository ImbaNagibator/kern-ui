'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type SeparatorOrientation = 'horizontal' | 'vertical';

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** Direction of the dividing line. @default 'horizontal' */
  orientation?: SeparatorOrientation;
  /** Hide the separator from assistive technology when it is purely visual. @default false */
  decorative?: boolean;
}

/**
 * Separator draws a thin dividing line between groups of content. It renders a
 * semantic `role="separator"` with `aria-orientation` unless `decorative` is set,
 * in which case it is hidden from assistive technology.
 */
export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(function Separator(
  { orientation = 'horizontal', decorative = false, className, ...rest },
  ref,
) {
  return (
    <div
      {...rest}
      ref={ref}
      role={decorative ? 'none' : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      aria-hidden={decorative || undefined}
      className={cx('kern-separator', className)}
      data-orientation={orientation}
    />
  );
});

Separator.displayName = 'Separator';

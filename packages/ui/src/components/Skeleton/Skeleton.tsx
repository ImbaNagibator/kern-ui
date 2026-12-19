'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';

export type SkeletonRounded = 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** Corner radius of the placeholder. @default 'md' */
  rounded?: SkeletonRounded;
}

/**
 * Skeleton is an animated placeholder shown while content loads. Set its width
 * and height through style or className; it is hidden from assistive technology
 * by default.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { rounded = 'md', className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx('kern-skeleton', className)}
      data-rounded={rounded}
      {...rest}
    />
  );
});

Skeleton.displayName = 'Skeleton';

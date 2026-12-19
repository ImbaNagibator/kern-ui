'use client';

import { forwardRef, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Button, type ButtonProps } from '../Button/Button';

export interface IconButtonProps extends Omit<
  ButtonProps,
  'children' | 'leftIcon' | 'rightIcon' | 'fullWidth' | 'asChild'
> {
  /** Accessible name for the action. Applied as `aria-label` — icon-only buttons have no visible text. */
  label: string;
  /** The icon to render. It is treated as decorative and hidden from assistive technology. */
  children: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, children, className, ...rest },
  ref,
) {
  return (
    <Button
      ref={ref}
      aria-label={label}
      className={cx('kern-icon-button', className)}
      leftIcon={children}
      {...rest}
    />
  );
});

IconButton.displayName = 'IconButton';

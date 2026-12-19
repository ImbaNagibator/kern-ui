'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

export type AlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Semantic colour family for the border, icon and title. @default 'neutral' */
  tone?: AlertTone;
  /** Decorative icon rendered before the content. */
  icon?: ReactNode;
}

/**
 * Alert shows a prominent message inline with the page. Use `AlertTitle` and
 * `AlertDescription` inside it; the root has `role="alert"` by default so
 * assistive technology announces it when it appears.
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { tone = 'neutral', icon, className, children, role = 'alert', ...rest },
  ref,
) {
  return (
    <div {...rest} ref={ref} role={role} className={cx('kern-alert', className)} data-tone={tone}>
      {icon !== undefined ? (
        <span className="kern-alert__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <div className="kern-alert__body">{children}</div>
    </div>
  );
});

Alert.displayName = 'Alert';

export type AlertTitleProps = HTMLAttributes<HTMLDivElement>;

export const AlertTitle = forwardRef<HTMLDivElement, AlertTitleProps>(function AlertTitle(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx('kern-alert__title', className)} {...rest} />;
});

AlertTitle.displayName = 'AlertTitle';

export type AlertDescriptionProps = HTMLAttributes<HTMLDivElement>;

export const AlertDescription = forwardRef<HTMLDivElement, AlertDescriptionProps>(
  function AlertDescription({ className, ...rest }, ref) {
    return <div ref={ref} className={cx('kern-alert__description', className)} {...rest} />;
  },
);

AlertDescription.displayName = 'AlertDescription';

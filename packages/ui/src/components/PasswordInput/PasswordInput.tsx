'use client';

import { forwardRef, useId, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../Field/context';
import { Input, type InputProps } from '../Input';

export interface PasswordInputProps extends Omit<InputProps, 'type' | 'suffix'> {
  /** Controlled visibility of the plain-text value. */
  visible?: boolean;
  /** Initial visibility for an uncontrolled toggle. @default false */
  defaultVisible?: boolean;
  /** Called with the next visibility whenever the show/hide button is pressed. */
  onVisibilityChange?: (visible: boolean) => void;
  /** Accessible label for the toggle while the password is hidden. @default 'Show password' */
  showLabel?: string;
  /** Accessible label for the toggle while the password is visible. @default 'Hide password' */
  hideLabel?: string;
  /** Show a Caps Lock hint below the field while Caps Lock is on. @default true */
  capsLockHint?: boolean;
  /** Text of the Caps Lock hint. @default 'Caps Lock is on' */
  capsLockLabel?: string;
  /** Additional class names merged onto the outer wrapper. */
  className?: string;
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8s-2.4 4.5-6.5 4.5S1.5 8 1.5 8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2.5 5.6C1.9 6.5 1.5 8 1.5 8s2.4 4.5 6.5 4.5c1.2 0 2.2-.3 3.1-.8M6.2 3.7c.6-.1 1.2-.2 1.8-.2 4.1 0 6.5 4.5 6.5 4.5s-.6 1.2-1.8 2.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M2 2l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * PasswordInput wraps Input with a show/hide toggle button and an optional
 * Caps Lock hint. The toggle exposes its state through `aria-pressed` and its
 * label changes between show and hide, so screen reader users know what the
 * button will do.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    {
      visible: visibleProp,
      defaultVisible = false,
      onVisibilityChange,
      showLabel = 'Show password',
      hideLabel = 'Hide password',
      capsLockHint = true,
      capsLockLabel = 'Caps Lock is on',
      className,
      disabled,
      readOnly = false,
      onKeyDown,
      onKeyUp,
      onBlur,
      'aria-describedby': ariaDescribedBy,
      ...rest
    },
    ref,
  ) {
    const generatedId = useId();
    const field = useFieldControl();
    const isDisabled = disabled ?? field.disabled ?? false;
    const [uncontrolledVisible, setUncontrolledVisible] = useState(defaultVisible);
    const isVisible = visibleProp ?? uncontrolledVisible;
    const [capsOn, setCapsOn] = useState(false);
    const hintId = `${generatedId}-caps-lock`;

    const updateCaps = (event: KeyboardEvent<HTMLInputElement>) => {
      if (!capsLockHint) return;
      setCapsOn(event.getModifierState?.('CapsLock') ?? false);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      updateCaps(event);
    };

    const handleKeyUp = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyUp?.(event);
      updateCaps(event);
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      onBlur?.(event);
      setCapsOn(false);
    };

    const toggle = () => {
      const next = !isVisible;
      if (visibleProp === undefined) setUncontrolledVisible(next);
      onVisibilityChange?.(next);
    };

    const describedBy = capsOn ? cx(ariaDescribedBy, hintId) || undefined : ariaDescribedBy;
    const showToggle = !isDisabled;

    return (
      <div className={cx('kern-password-input', className)}>
        <Input
          {...rest}
          ref={ref}
          type={isVisible ? 'text' : 'password'}
          disabled={disabled}
          readOnly={readOnly}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onBlur={handleBlur}
          aria-describedby={describedBy}
          suffix={
            showToggle ? (
              <button
                type="button"
                className="kern-password-input__toggle"
                aria-label={isVisible ? hideLabel : showLabel}
                aria-pressed={isVisible}
                onClick={toggle}
              >
                {isVisible ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            ) : undefined
          }
        />
        {capsOn ? (
          <p id={hintId} className="kern-password-input__hint" role="status">
            {capsLockLabel}
          </p>
        ) : null}
      </div>
    );
  },
);

PasswordInput.displayName = 'PasswordInput';

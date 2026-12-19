'use client';

import {
  forwardRef,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../Field/context';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  /** Control height, padding and text size. @default 'md' */
  size?: InputSize;
  /** Mark the control as invalid. Overrides the state inherited from a `Field`. */
  invalid?: boolean;
  /** Decorative content inside the control before the text, for example an icon or a currency symbol. */
  prefix?: ReactNode;
  /** Decorative content inside the control after the text. */
  suffix?: ReactNode;
  /**
   * Show a clear button while the input has a value. With a controlled `value`,
   * pair it with `onClear` and reset the value there.
   */
  clearable?: boolean;
  /** Called when the clear button is pressed. Uncontrolled inputs are emptied automatically. */
  onClear?: () => void;
  /** Accessible label for the clear button. @default 'Clear' */
  clearLabel?: string;
}

function ClearIcon() {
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

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    size = 'md',
    invalid,
    prefix,
    suffix,
    clearable = false,
    onClear,
    clearLabel = 'Clear',
    className,
    id,
    disabled,
    required,
    readOnly = false,
    value,
    defaultValue,
    onChange,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const fieldProps = useFieldControl();
  const inputRef = useRef<HTMLInputElement>(null);

  const resolvedId = id ?? fieldProps.id;
  const resolvedDisabled = disabled ?? fieldProps.disabled ?? false;
  const resolvedRequired = required ?? fieldProps.required ?? false;
  const isInvalid =
    invalid ??
    (ariaInvalid === true || ariaInvalid === 'true' || fieldProps['aria-invalid'] === true);
  const describedBy = cx(fieldProps['aria-describedby'], ariaDescribedBy) || undefined;

  const isControlled = value !== undefined;
  const [hasUncontrolledValue, setHasUncontrolledValue] = useState(
    defaultValue != null && String(defaultValue) !== '',
  );
  const hasValue = isControlled ? value != null && String(value) !== '' : hasUncontrolledValue;
  const showClear = clearable && hasValue && !resolvedDisabled && !readOnly;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setHasUncontrolledValue(event.target.value !== '');
    onChange?.(event);
  };

  const handleClear = () => {
    if (!isControlled) {
      setHasUncontrolledValue(false);
      if (inputRef.current) inputRef.current.value = '';
    }
    onClear?.();
    inputRef.current?.focus();
  };

  // Clicks on the padding or decorative affixes should still focus the field.
  const handleWrapperClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) inputRef.current?.focus();
  };

  return (
    <div
      className={cx('kern-input', className)}
      data-size={size}
      data-invalid={isInvalid || undefined}
      data-disabled={resolvedDisabled || undefined}
      onClick={handleWrapperClick}
    >
      {prefix != null ? (
        <span className="kern-input__affix kern-input__affix--prefix">{prefix}</span>
      ) : null}
      <input
        {...rest}
        ref={composeRefs(ref, inputRef)}
        id={resolvedId}
        className="kern-input__field"
        disabled={resolvedDisabled}
        required={resolvedRequired}
        readOnly={readOnly}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-describedby={describedBy}
        aria-invalid={isInvalid || undefined}
      />
      {showClear ? (
        <button
          type="button"
          className="kern-input__clear"
          aria-label={clearLabel}
          onClick={handleClear}
        >
          <ClearIcon />
        </button>
      ) : null}
      {suffix != null ? (
        <span className="kern-input__affix kern-input__affix--suffix">{suffix}</span>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';

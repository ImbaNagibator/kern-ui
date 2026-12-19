'use client';

import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type ChangeEventHandler,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useFieldState } from '../Field/context';
import { Spinner } from '../Spinner/Spinner';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'role' | 'onChange'
> {
  /** Track and label size. @default 'md' */
  size?: SwitchSize;
  /** Controlled on/off state. */
  checked?: boolean;
  /** Initial on/off state for an uncontrolled switch. */
  defaultChecked?: boolean;
  /** Called with the next state whenever the user flips the switch. */
  onCheckedChange?: (checked: boolean) => void;
  /** Native change handler, called with the underlying checkbox event. */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** Visible label rendered next to the track. */
  label?: ReactNode;
  /** Secondary text rendered under the label and referenced through `aria-describedby`. */
  description?: ReactNode;
  /** Place the label before or after the track. @default 'end' */
  labelPosition?: 'start' | 'end';
  /** Show a spinner in the thumb and block changes while the new state is being saved. */
  loading?: boolean;
  /** Mark the switch invalid. Overrides the state inherited from a `Field` or `FieldGroup`. */
  invalid?: boolean;
  /** Additional class names merged onto the root element. */
  className?: string;
}

/**
 * Switch toggles a single setting on or off. It is a native checkbox input with
 * `role="switch"`, so Space flips it, labels work and forms submit its value
 * without any hidden inputs.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  {
    size = 'md',
    checked,
    defaultChecked,
    onCheckedChange,
    onChange,
    onClick,
    label,
    description,
    labelPosition = 'end',
    loading = false,
    invalid,
    disabled,
    required,
    readOnly = false,
    id,
    className,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const [uncontrolledChecked, setUncontrolledChecked] = useState(Boolean(defaultChecked));

  const field = useFieldState({
    id,
    invalid,
    disabled,
    required,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
  });

  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : uncontrolledChecked;
  const isDisabled = field.disabled || loading;

  const hasDescription =
    description !== undefined &&
    description !== null &&
    description !== false &&
    description !== '';
  const hasLabel = label !== undefined && label !== null && label !== false && label !== '';
  const hasText = hasLabel || hasDescription;
  const controlId = field.id ?? `${generatedId}-switch`;
  const descriptionId = hasDescription ? `${controlId}-description` : undefined;
  const describedBy = [field.describedBy, descriptionId].filter(Boolean).join(' ') || undefined;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (readOnly || loading) {
      event.preventDefault();
      return;
    }
    const next = event.target.checked;
    if (!isControlled) setUncontrolledChecked(next);
    onCheckedChange?.(next);
    onChange?.(event);
  };

  const handleClick = (event: MouseEvent<HTMLInputElement>) => {
    onClick?.(event);
    if (readOnly || loading) event.preventDefault();
  };

  return (
    <span
      className={cx('kern-switch', className)}
      data-size={size}
      data-invalid={field.invalid || undefined}
      data-disabled={isDisabled || undefined}
      data-label-position={labelPosition}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
    >
      <span className="kern-switch__control">
        <input
          {...rest}
          ref={composeRefs(ref)}
          id={controlId}
          type="checkbox"
          role="switch"
          className="kern-switch__input"
          checked={isControlled ? isChecked : undefined}
          defaultChecked={isControlled ? undefined : defaultChecked}
          disabled={isDisabled}
          required={field.required}
          readOnly={readOnly}
          onChange={handleChange}
          onClick={handleClick}
          aria-describedby={describedBy}
          aria-invalid={field.invalid || undefined}
        />
        <span className="kern-switch__track" aria-hidden="true">
          <span className="kern-switch__thumb">
            {loading ? <Spinner size="xs" label={null} className="kern-switch__spinner" /> : null}
          </span>
        </span>
      </span>
      {hasText ? (
        <span className="kern-switch__text">
          {hasLabel ? (
            <label className="kern-switch__label" htmlFor={controlId}>
              {label}
            </label>
          ) : null}
          {hasDescription ? (
            <span id={descriptionId} className="kern-switch__description">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
});

Switch.displayName = 'Switch';

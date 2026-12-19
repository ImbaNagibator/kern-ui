'use client';

import {
  forwardRef,
  useId,
  type ChangeEvent,
  type ChangeEventHandler,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useFieldState } from '../Field/context';
import { useRadioGroupContext } from './context';

export type RadioSize = 'sm' | 'md' | 'lg';

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'onChange'
> {
  /** Control circle and text size. @default 'md' */
  size?: RadioSize;
  /** Visible label rendered next to the radio. Inside a `RadioGroup`, pass one per option. */
  label?: ReactNode;
  /** Secondary text rendered under the label and referenced through `aria-describedby`. */
  description?: ReactNode;
  /** Mark the radio invalid. Overrides the state inherited from a `Field` or `RadioGroup`. */
  invalid?: boolean;
  /** Called when the radio becomes selected. */
  onCheckedChange?: (checked: boolean) => void;
  /** Native change handler, called with the underlying radio event. */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** Additional class names merged onto the root element. */
  className?: string;
}

/**
 * Radio is a native radio input behind a token-styled circle. Use it inside a
 * `RadioGroup` to select one value from a list, or standalone inside a `Field`
 * with a shared `name` for hand-written groups.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  {
    size = 'md',
    label,
    description,
    invalid,
    disabled,
    required,
    id,
    name,
    value,
    checked,
    defaultChecked,
    onChange,
    onCheckedChange,
    className,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const group = useRadioGroupContext();

  const field = useFieldState({
    id,
    invalid,
    disabled,
    required,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
  });

  const itemValue =
    value == null ? '' : Array.isArray(value) ? String(value[0] ?? '') : String(value);
  const isControlled = checked !== undefined || group !== null;
  const resolvedChecked =
    checked !== undefined ? checked : group ? group.value === itemValue : undefined;

  const hasDescription =
    description !== undefined &&
    description !== null &&
    description !== false &&
    description !== '';
  const hasLabel = label !== undefined && label !== null && label !== false && label !== '';
  const hasText = hasLabel || hasDescription;
  const controlId = field.id ?? `${generatedId}-radio`;
  const descriptionId = hasDescription ? `${controlId}-description` : undefined;
  const describedBy = [field.describedBy, descriptionId].filter(Boolean).join(' ') || undefined;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (group) group.select(itemValue);
    onCheckedChange?.(event.target.checked);
    onChange?.(event);
  };

  return (
    <span
      className={cx('kern-radio', className)}
      data-size={size}
      data-invalid={field.invalid || undefined}
      data-disabled={field.disabled || undefined}
    >
      <input
        {...rest}
        ref={composeRefs(ref)}
        id={controlId}
        type="radio"
        className="kern-radio__input"
        name={name ?? group?.name}
        value={value}
        checked={isControlled ? resolvedChecked : undefined}
        defaultChecked={isControlled ? undefined : defaultChecked}
        disabled={field.disabled}
        required={field.required}
        onChange={handleChange}
        aria-describedby={describedBy}
        aria-invalid={field.invalid || undefined}
      />
      <span className="kern-radio__circle" aria-hidden="true">
        <span className="kern-radio__dot" />
      </span>
      {hasText ? (
        <span className="kern-radio__text">
          {hasLabel ? (
            <label className="kern-radio__label" htmlFor={controlId}>
              {label}
            </label>
          ) : null}
          {hasDescription ? (
            <span id={descriptionId} className="kern-radio__description">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
});

Radio.displayName = 'Radio';

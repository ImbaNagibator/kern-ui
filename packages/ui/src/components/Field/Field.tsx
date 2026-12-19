'use client';

import { forwardRef, useId, useMemo, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { FieldContext, type FieldContextValue } from './context';
import { Label } from './Label';

export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Visible label text. The label is associated with the control automatically. */
  label?: ReactNode;
  /** Helper text shown below the control. Hidden while an error is present. */
  description?: ReactNode;
  /** Validation message. When set, the field becomes invalid and the message replaces the description. */
  error?: ReactNode;
  /** Marks the control as required and appends an asterisk to the label. */
  required?: boolean;
  /** Disables the control and dims the field. */
  disabled?: boolean;
  /** Keep the label available to screen readers but hide it visually. */
  hideLabel?: boolean;
  /** The control. `Input`, `Textarea` and anything using `useFieldControl` pick the field up automatically. */
  children: ReactNode;
  /** Id for the control. Generated when omitted. */
  id?: string;
  /** Additional class names merged onto the field wrapper. */
  className?: string;
}

export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  {
    label,
    description,
    error,
    required = false,
    disabled = false,
    hideLabel = false,
    children,
    id,
    className,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const controlId = id ?? `${generatedId}-control`;
  const descriptionId = `${controlId}-description`;
  const errorId = `${controlId}-error`;

  const hasError = error !== undefined && error !== null && error !== false && error !== '';
  const hasDescription =
    !hasError &&
    description !== undefined &&
    description !== null &&
    description !== false &&
    description !== '';

  const describedBy = hasError ? errorId : hasDescription ? descriptionId : undefined;

  const context = useMemo<FieldContextValue>(
    () => ({
      controlId,
      describedBy,
      invalid: hasError,
      disabled,
      required,
    }),
    [controlId, describedBy, hasError, disabled, required],
  );

  return (
    <div
      ref={ref}
      className={cx('kern-field', className)}
      data-invalid={hasError || undefined}
      data-disabled={disabled || undefined}
      {...rest}
    >
      {label != null && label !== false && label !== '' ? (
        <Label
          htmlFor={controlId}
          required={required}
          className={hideLabel ? 'kern-field__label kern-sr-only' : 'kern-field__label'}
        >
          {label}
        </Label>
      ) : null}
      <FieldContext.Provider value={context}>{children}</FieldContext.Provider>
      {hasError ? (
        <p id={errorId} className="kern-field__error" role="alert">
          {error}
        </p>
      ) : hasDescription ? (
        <p id={descriptionId} className="kern-field__description">
          {description}
        </p>
      ) : null}
    </div>
  );
});

Field.displayName = 'Field';

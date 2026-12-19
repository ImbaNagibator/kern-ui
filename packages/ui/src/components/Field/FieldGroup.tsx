'use client';

import { forwardRef, useId, useMemo, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { FieldGroupContext, type FieldContextValue } from './context';

export type FieldGroupOrientation = 'vertical' | 'horizontal';

export interface FieldGroupProps extends Omit<
  FieldsetHTMLAttributes<HTMLFieldSetElement>,
  'children'
> {
  /** Legend text describing the group. Exposed to assistive technology through a `<legend>`. */
  label?: ReactNode;
  /** Helper text shown below the options. Hidden while an error is present. */
  description?: ReactNode;
  /** Validation message. When set, the group becomes invalid and the message replaces the description. */
  error?: ReactNode;
  /** Force the invalid state without showing an error message. Overrides the state implied by `error`. */
  invalid?: boolean;
  /** Marks every control inside the group as required and appends an asterisk to the legend. */
  required?: boolean;
  /** Disables every control inside the group and dims the group. */
  disabled?: boolean;
  /** Keep the legend available to screen readers but hide it visually. */
  hideLabel?: boolean;
  /** Layout hint carried as `data-orientation` for the options inside the group. @default 'vertical' */
  orientation?: FieldGroupOrientation;
  /** Optional id that seeds the generated description and error ids. */
  id?: string;
  /** The controls in the group. `Checkbox`, `Radio`, `Switch` and custom controls using `useFieldGroupControl` join it automatically. */
  children: ReactNode;
  /** Additional class names merged onto the fieldset. */
  className?: string;
}

/**
 * Groups related choice controls under one legend, description and error
 * message. Renders a native `<fieldset>` so screen readers announce the legend
 * before the options, and exposes the group state to controls through context.
 */
export const FieldGroup = forwardRef<HTMLFieldSetElement, FieldGroupProps>(function FieldGroup(
  {
    label,
    description,
    error,
    invalid,
    required = false,
    disabled = false,
    hideLabel = false,
    orientation = 'vertical',
    children,
    id,
    className,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const groupId = id ?? `${generatedId}-group`;
  const descriptionId = `${groupId}-description`;
  const errorId = `${groupId}-error`;

  const hasError = error !== undefined && error !== null && error !== false && error !== '';
  const hasDescription =
    !hasError &&
    description !== undefined &&
    description !== null &&
    description !== false &&
    description !== '';
  const isInvalid = invalid ?? hasError;

  const describedBy = hasError ? errorId : hasDescription ? descriptionId : undefined;

  const context = useMemo<FieldContextValue>(
    () => ({
      controlId: groupId,
      describedBy,
      invalid: isInvalid,
      disabled,
      required,
    }),
    [groupId, describedBy, isInvalid, disabled, required],
  );

  return (
    <fieldset
      ref={ref}
      className={cx('kern-field', 'kern-field-group', className)}
      data-invalid={isInvalid || undefined}
      data-disabled={disabled || undefined}
      data-orientation={orientation}
      disabled={disabled || undefined}
      {...rest}
    >
      {label != null && label !== false && label !== '' ? (
        <legend
          className={cx('kern-label', 'kern-field-group__legend', hideLabel && 'kern-sr-only')}
        >
          {label}
          {required ? (
            <span className="kern-label__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </legend>
      ) : null}
      <FieldGroupContext.Provider value={context}>{children}</FieldGroupContext.Provider>
      {hasError ? (
        <p id={errorId} className="kern-field__error" role="alert">
          {error}
        </p>
      ) : hasDescription ? (
        <p id={descriptionId} className="kern-field__description">
          {description}
        </p>
      ) : null}
    </fieldset>
  );
});

FieldGroup.displayName = 'FieldGroup';

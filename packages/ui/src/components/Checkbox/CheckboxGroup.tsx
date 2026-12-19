'use client';

import { forwardRef, useMemo, useState, type FieldsetHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { FieldGroup, type FieldGroupOrientation } from '../Field/FieldGroup';
import { CheckboxGroupContext, type CheckboxGroupContextValue } from './context';

export interface CheckboxGroupProps extends Omit<
  FieldsetHTMLAttributes<HTMLFieldSetElement>,
  'children' | 'defaultValue'
> {
  /** Visible legend for the group. Exposed through a `<legend>` element. */
  label?: ReactNode;
  /** Helper text shown below the options. Hidden while an error is present. */
  description?: ReactNode;
  /** Validation message. When set, the group becomes invalid and every option reports `aria-invalid`. */
  error?: ReactNode;
  /** Force the invalid state without an error message. */
  invalid?: boolean;
  /** Marks every option as required. */
  required?: boolean;
  /** Disables every option and dims the group. */
  disabled?: boolean;
  /** Keep the legend available to screen readers but hide it visually. */
  hideLabel?: boolean;
  /** Stack options vertically or wrap them in a row. @default 'vertical' */
  orientation?: FieldGroupOrientation;
  /** Controlled list of checked option values. */
  value?: string[];
  /** Initial checked option values for an uncontrolled group. */
  defaultValue?: string[];
  /** Called with the next list of checked values whenever an option is toggled. */
  onValueChange?: (value: string[]) => void;
  /** Shared form field name applied to every option input. */
  name?: string;
  /** Id that seeds the generated description and error ids. */
  id?: string;
  /** `Checkbox` options. Each option needs a `value` prop. */
  children: ReactNode;
  /** Additional class names merged onto the fieldset. */
  className?: string;
}

/**
 * CheckboxGroup coordinates a list of `Checkbox` options: selection lives here
 * as a `string[]`, the legend/description/error wiring comes from `FieldGroup`,
 * and every option stays a native checkbox for forms and keyboard use.
 */
export const CheckboxGroup = forwardRef<HTMLFieldSetElement, CheckboxGroupProps>(
  function CheckboxGroup(
    {
      label,
      description,
      error,
      invalid,
      required = false,
      disabled = false,
      hideLabel = false,
      orientation = 'vertical',
      value,
      defaultValue,
      onValueChange,
      name,
      id,
      children,
      className,
      ...rest
    },
    ref,
  ) {
    const isControlled = value !== undefined;
    const [uncontrolled, setUncontrolled] = useState<string[]>(() => defaultValue ?? []);
    const selected = isControlled ? value : uncontrolled;

    const context = useMemo<CheckboxGroupContextValue>(
      () => ({
        value: selected,
        name,
        toggle: (itemValue, next) => {
          const updated = next
            ? selected.includes(itemValue)
              ? selected
              : [...selected, itemValue]
            : selected.filter((entry) => entry !== itemValue);
          if (!isControlled) setUncontrolled(updated);
          onValueChange?.(updated);
        },
      }),
      [selected, name, isControlled, onValueChange],
    );

    return (
      <FieldGroup
        ref={ref}
        label={label}
        description={description}
        error={error}
        invalid={invalid}
        required={required}
        disabled={disabled}
        hideLabel={hideLabel}
        orientation={orientation}
        id={id}
        className={cx('kern-checkbox-group', className)}
        {...rest}
      >
        <div className="kern-checkbox-group__options" data-orientation={orientation}>
          <CheckboxGroupContext.Provider value={context}>{children}</CheckboxGroupContext.Provider>
        </div>
      </FieldGroup>
    );
  },
);

CheckboxGroup.displayName = 'CheckboxGroup';

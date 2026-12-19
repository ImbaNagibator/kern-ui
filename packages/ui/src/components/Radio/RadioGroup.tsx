'use client';

import {
  forwardRef,
  useId,
  useMemo,
  useState,
  type FieldsetHTMLAttributes,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';
import { FieldGroup, type FieldGroupOrientation } from '../Field/FieldGroup';
import { RadioGroupContext, type RadioGroupContextValue } from './context';

export interface RadioGroupProps extends Omit<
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
  /** Marks every radio as required. */
  required?: boolean;
  /** Disables every radio and dims the group. */
  disabled?: boolean;
  /** Keep the legend available to screen readers but hide it visually. */
  hideLabel?: boolean;
  /** Stack options vertically or wrap them in a row. @default 'vertical' */
  orientation?: FieldGroupOrientation;
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for an uncontrolled group. */
  defaultValue?: string;
  /** Called with the newly selected value when the user picks an option. */
  onValueChange?: (value: string) => void;
  /** Shared form field name for the radio inputs. Generated when omitted so arrow keys work. */
  name?: string;
  /** Id that seeds the generated description and error ids. */
  id?: string;
  /** `Radio` options. Each option needs a `value` prop. */
  children: ReactNode;
  /** Additional class names merged onto the fieldset. */
  className?: string;
}

/**
 * RadioGroup coordinates a list of `Radio` options under one name and legend:
 * exactly one option is selected, native radio arrow keys move the selection,
 * and selecting a value calls `onValueChange`.
 */
export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(function RadioGroup(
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
  const generatedName = useId();
  const groupName = name ?? `kern-radio-${generatedName.replace(/[^a-zA-Z0-9_-]/g, '') || 'group'}`;
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState<string | undefined>(defaultValue);
  const selected = isControlled ? value : uncontrolled;

  const context = useMemo<RadioGroupContextValue>(
    () => ({
      name: groupName,
      value: selected,
      select: (next) => {
        if (!isControlled) setUncontrolled(next);
        onValueChange?.(next);
      },
    }),
    [groupName, selected, isControlled, onValueChange],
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
      className={cx('kern-radio-group', className)}
      {...rest}
    >
      <div className="kern-radio-group__options" data-orientation={orientation}>
        <RadioGroupContext.Provider value={context}>{children}</RadioGroupContext.Provider>
      </div>
    </FieldGroup>
  );
});

RadioGroup.displayName = 'RadioGroup';

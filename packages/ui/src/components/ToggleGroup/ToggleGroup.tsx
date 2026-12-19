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
import { ToggleGroupContext, type ToggleGroupContextValue } from './context';

export type ToggleGroupType = 'single' | 'multiple';
export type ToggleGroupSize = 'sm' | 'md' | 'lg';
export type ToggleGroupVariant = 'default' | 'segmented';

interface ToggleGroupBaseProps extends Omit<
  FieldsetHTMLAttributes<HTMLFieldSetElement>,
  'children' | 'defaultValue' | 'onChange' | 'value'
> {
  /** Visible legend for the group. Exposed through a `<legend>` element. */
  label?: ReactNode;
  /** Helper text shown below the items. Hidden while an error is present. */
  description?: ReactNode;
  /** Validation message. When set, the group becomes invalid and every item reports `aria-invalid`. */
  error?: ReactNode;
  /** Force the invalid state without an error message. */
  invalid?: boolean;
  /** Marks the group as required. Single groups use radio semantics; multiple groups need a name for native validation. */
  required?: boolean;
  /** Disables every item and dims the group. */
  disabled?: boolean;
  /** Keep the legend available to screen readers but hide it visually. */
  hideLabel?: boolean;
  /** Lay items out in a row or stack them vertically. @default 'horizontal' */
  orientation?: FieldGroupOrientation;
  /** Visual style: separate toggle buttons or a joined segmented control. @default 'default' */
  variant?: ToggleGroupVariant;
  /** Item height, padding and text size. @default 'md' */
  size?: ToggleGroupSize;
  /** Shared form field name applied to every item input. */
  name?: string;
  /** Id that seeds the generated description and error ids. */
  id?: string;
  /** `ToggleGroupItem` children. Each item needs a `value` prop. */
  children: ReactNode;
  /** Additional class names merged onto the root element. */
  className?: string;
}

export interface ToggleGroupSingleProps extends ToggleGroupBaseProps {
  /** Selection mode. `single` behaves like a radio group: exactly one item may be active. @default 'single' */
  type?: 'single';
  /** Controlled selected value, or null when nothing is selected. */
  value?: string | null;
  /** Initial selected value for an uncontrolled group. */
  defaultValue?: string | null;
  /** Called with the newly selected value when the user picks an item. */
  onValueChange?: (value: string | null) => void;
}

export interface ToggleGroupMultipleProps extends ToggleGroupBaseProps {
  /** Selection mode. `multiple` allows any number of active items (checkbox semantics). */
  type: 'multiple';
  /** Controlled list of selected values. */
  value?: string[];
  /** Initial selected values for an uncontrolled group. */
  defaultValue?: string[];
  /** Called with the next list of selected values whenever an item is toggled. */
  onValueChange?: (value: string[]) => void;
}

export type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

/**
 * ToggleGroup is a set of two-state buttons backed by native radio inputs
 * (`type="single"`) or checkboxes (`type="multiple"`). Single selection gets
 * native arrow-key navigation and roving focus; multiple selection supports
 * Space to toggle and arrow keys to move between items. Use `variant="segmented"`
 * for a joined segmented control.
 */
export const ToggleGroup = forwardRef<HTMLDivElement, ToggleGroupProps>(
  function ToggleGroup(props, ref) {
    const {
      label,
      description,
      error,
      invalid,
      required = false,
      disabled = false,
      hideLabel = false,
      orientation = 'horizontal',
      variant = 'default',
      size = 'md',
      type = 'single',
      value,
      defaultValue,
      onValueChange,
      name,
      id,
      children,
      className,
      ...rest
    } = props;

    const generatedName = useId();
    const groupName =
      type === 'single'
        ? (name ?? `kern-toggle-${generatedName.replace(/[^a-zA-Z0-9_-]/g, '') || 'group'}`)
        : name;

    const isControlled = value !== undefined;
    const [uncontrolled, setUncontrolled] = useState<string[]>(() => {
      if (type === 'multiple') {
        return Array.isArray(defaultValue) ? defaultValue : [];
      }
      return typeof defaultValue === 'string' ? [defaultValue] : [];
    });

    const selected: string[] = useMemo(() => {
      if (isControlled) {
        if (type === 'multiple') return Array.isArray(value) ? value : [];
        return typeof value === 'string' ? [value] : [];
      }
      return uncontrolled;
    }, [isControlled, type, value, uncontrolled]);

    const context = useMemo<ToggleGroupContextValue>(
      () => ({
        type,
        selected,
        name: groupName,
        select: (itemValue) => {
          if (type === 'multiple') {
            const next = selected.includes(itemValue)
              ? selected.filter((entry) => entry !== itemValue)
              : [...selected, itemValue];
            if (!isControlled) setUncontrolled(next);
            (onValueChange as ((next: string[]) => void) | undefined)?.(next);
            return;
          }
          if (selected.includes(itemValue)) return;
          const next = [itemValue];
          if (!isControlled) setUncontrolled(next);
          (onValueChange as ((next: string | null) => void) | undefined)?.(itemValue);
        },
      }),
      [type, selected, groupName, isControlled, onValueChange],
    );

    return (
      <div
        ref={ref}
        className={cx('kern-toggle-group', className)}
        data-variant={variant}
        data-size={size}
        data-orientation={orientation}
      >
        <FieldGroup
          label={label}
          description={description}
          error={error}
          invalid={invalid}
          required={required}
          disabled={disabled}
          hideLabel={hideLabel}
          orientation={orientation}
          id={id}
          className="kern-toggle-group__field"
          {...rest}
        >
          <div className="kern-toggle-group__options" data-orientation={orientation}>
            <ToggleGroupContext.Provider value={context}>{children}</ToggleGroupContext.Provider>
          </div>
        </FieldGroup>
      </div>
    );
  },
);

ToggleGroup.displayName = 'ToggleGroup';

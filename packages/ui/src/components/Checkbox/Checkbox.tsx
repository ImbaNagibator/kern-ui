'use client';

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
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
import { useCheckboxGroupContext } from './context';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'onChange'
> {
  /** Control box and text size. @default 'md' */
  size?: CheckboxSize;
  /** Controlled checked state. Leave undefined to let the checkbox own its state or follow a `CheckboxGroup`. */
  checked?: boolean;
  /** Initial checked state for an uncontrolled checkbox. */
  defaultChecked?: boolean;
  /**
   * Show the mixed state: neither checked nor unchecked. Sets the native
   * indeterminate flag and `aria-checked="mixed"`. It is visual only — the
   * checked state is still driven by `checked` / `defaultChecked` or a group.
   */
  indeterminate?: boolean;
  /** Called with the next checked state whenever the user toggles the checkbox. */
  onCheckedChange?: (checked: boolean) => void;
  /** Native change handler, called with the underlying checkbox event. */
  onChange?: ChangeEventHandler<HTMLInputElement>;
  /** Visible label rendered next to the box. Inside a `CheckboxGroup`, pass one per option. */
  label?: ReactNode;
  /** Secondary text rendered under the label and referenced through `aria-describedby`. */
  description?: ReactNode;
  /** Mark the checkbox invalid. Overrides the state inherited from a `Field` or `CheckboxGroup`. */
  invalid?: boolean;
  /** Additional class names merged onto the root element. */
  className?: string;
}

function CheckIcon() {
  return (
    <svg
      className="kern-checkbox__icon kern-checkbox__icon--check"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 6.2 4.8 8.5 9.5 3.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DashIcon() {
  return (
    <svg
      className="kern-checkbox__icon kern-checkbox__icon--dash"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 6h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Checkbox is a native checkbox input behind a token-styled box. It works
 * uncontrolled, controlled with `checked` / `onCheckedChange`, inside a `Field`
 * for a single option and inside a `CheckboxGroup` for lists of options.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    size = 'md',
    checked,
    defaultChecked,
    indeterminate = false,
    onCheckedChange,
    onChange,
    onClick,
    label,
    description,
    invalid,
    disabled,
    required,
    readOnly = false,
    id,
    name,
    value,
    className,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const group = useCheckboxGroupContext();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolledChecked, setUncontrolledChecked] = useState(Boolean(defaultChecked));

  const field = useFieldState({
    id,
    invalid,
    disabled,
    required,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
  });

  const isExplicitControlled = checked !== undefined;
  const isControlled = isExplicitControlled || group !== null;
  const itemValue =
    value == null ? 'on' : Array.isArray(value) ? String(value[0] ?? 'on') : String(value);
  const isChecked = isExplicitControlled
    ? checked
    : group
      ? group.value.includes(itemValue)
      : uncontrolledChecked;

  const resolvedName = name ?? group?.name;
  // A required checkbox in a named group means "at least one of this name".
  // Without a shared name, native `required` would demand every option, so the
  // requirement is exposed through aria-required instead.
  const useNativeRequired = field.required && (!group || Boolean(resolvedName));
  const useAriaRequired = field.required && Boolean(group) && !resolvedName;

  const hasDescription =
    description !== undefined &&
    description !== null &&
    description !== false &&
    description !== '';
  const hasLabel = label !== undefined && label !== null && label !== false && label !== '';
  const hasText = hasLabel || hasDescription;
  const controlId = field.id ?? `${generatedId}-checkbox`;
  const descriptionId = hasDescription ? `${controlId}-description` : undefined;
  const describedBy = [field.describedBy, descriptionId].filter(Boolean).join(' ') || undefined;

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (readOnly) {
      event.preventDefault();
      return;
    }
    const next = event.target.checked;
    if (!isExplicitControlled) {
      if (group) group.toggle(itemValue, next);
      else setUncontrolledChecked(next);
    }
    onCheckedChange?.(next);
    onChange?.(event);
  };

  const handleClick = (event: MouseEvent<HTMLInputElement>) => {
    onClick?.(event);
    if (readOnly) event.preventDefault();
  };

  return (
    <span
      className={cx('kern-checkbox', className)}
      data-size={size}
      data-invalid={field.invalid || undefined}
      data-disabled={field.disabled || undefined}
      data-indeterminate={indeterminate || undefined}
    >
      <input
        {...rest}
        ref={composeRefs(ref, inputRef)}
        id={controlId}
        type="checkbox"
        className="kern-checkbox__input"
        name={resolvedName}
        value={value}
        checked={isControlled ? isChecked : undefined}
        defaultChecked={isControlled ? undefined : defaultChecked}
        disabled={field.disabled}
        required={useNativeRequired}
        aria-required={useAriaRequired || undefined}
        readOnly={readOnly}
        onChange={handleChange}
        onClick={handleClick}
        aria-describedby={describedBy}
        aria-invalid={field.invalid || undefined}
        aria-checked={indeterminate ? 'mixed' : undefined}
      />
      <span className="kern-checkbox__box" aria-hidden="true">
        <CheckIcon />
        <DashIcon />
      </span>
      {hasText ? (
        <span className="kern-checkbox__text">
          {hasLabel ? (
            <label className="kern-checkbox__label" htmlFor={controlId}>
              {label}
            </label>
          ) : null}
          {hasDescription ? (
            <span id={descriptionId} className="kern-checkbox__description">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
});

Checkbox.displayName = 'Checkbox';

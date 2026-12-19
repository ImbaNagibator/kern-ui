'use client';

import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useFieldState } from '../Field/context';

export type NumberInputSize = 'sm' | 'md' | 'lg';

export interface NumberInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix' | 'value' | 'defaultValue' | 'onChange' | 'type' | 'min' | 'max' | 'step'
> {
  /** Control height, padding and text size. @default 'md' */
  size?: NumberInputSize;
  /** Controlled numeric value, or null when the field is empty. */
  value?: number | null;
  /** Initial numeric value for an uncontrolled input, or null when empty. */
  defaultValue?: number | null;
  /** Called with the parsed number whenever the value changes, or null when the input is cleared. */
  onValueChange?: (value: number | null) => void;
  /** Minimum allowed value. Typed values are clamped on blur and stepping stops here. */
  min?: number;
  /** Maximum allowed value. Typed values are clamped on blur and stepping stops here. */
  max?: number;
  /** Amount added or subtracted by the stepper buttons, ArrowUp/ArrowDown and, multiplied by ten, PageUp/PageDown. @default 1 */
  step?: number;
  /** Maximum number of fraction digits. Defaults to the decimals found in `step`, `min` and `max`. */
  precision?: number;
  /** Locale used by Intl.NumberFormat for grouping and decimal separators. Defaults to the runtime locale. */
  locale?: string;
  /** Options passed to Intl.NumberFormat when formatting the value. */
  formatOptions?: Intl.NumberFormatOptions;
  /** Mark the control as invalid. Overrides the state inherited from a `Field`. */
  invalid?: boolean;
  /** Decorative content inside the control before the value. */
  prefix?: ReactNode;
  /** Decorative content inside the control after the value. */
  suffix?: ReactNode;
  /** Hide the increment and decrement buttons and rely on keyboard stepping only. */
  hideStepper?: boolean;
  /** Accessible label for the increment button. @default 'Increment' */
  incrementLabel?: string;
  /** Accessible label for the decrement button. @default 'Decrement' */
  decrementLabel?: string;
  /** Additional class names merged onto the wrapper. */
  className?: string;
}

function decimalsOf(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const text = String(value);
  const exponentIndex = text.indexOf('e-');
  if (exponentIndex !== -1) {
    const mantissa = Number(text.slice(0, exponentIndex));
    const exponent = Number(text.slice(exponentIndex + 2));
    return decimalsOf(mantissa) + exponent;
  }
  const dot = text.indexOf('.');
  return dot === -1 ? 0 : text.length - dot - 1;
}

function roundTo(value: number, digits: number): number {
  if (!Number.isFinite(value)) return value;
  return Number(value.toFixed(Math.min(Math.max(digits, 0), 20)));
}

function createParser(formatter: Intl.NumberFormat): (raw: string) => number {
  const parts = formatter.formatToParts(-12345.6);
  const group = parts.find((part) => part.type === 'group')?.value ?? null;
  const decimal = parts.find((part) => part.type === 'decimal')?.value ?? '.';
  const minus = parts.find((part) => part.type === 'minusSign')?.value ?? '-';

  return (raw: string): number => {
    let text = raw.trim().replace(/\s/g, '');
    if (!text) return Number.NaN;
    text = text.split(minus).join('-');
    if (group) text = text.split(group).join('');
    if (decimal !== '.') text = text.split(decimal).join('.');
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(text)) return Number.NaN;
    return Number(text);
  };
}

function ChevronIcon({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direction === 'up' ? 'M2.5 7.5 6 4l3.5 3.5' : 'M2.5 4.5 6 8l3.5-3.5'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * NumberInput is a locale-aware numeric field with stepper buttons. The text
 * input exposes the ARIA spinbutton role and supports ArrowUp/ArrowDown
 * stepping, PageUp/PageDown (ten steps), Home/End (to min/max), clamping on
 * blur, precision control and Intl.NumberFormat display.
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  {
    size = 'md',
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    step = 1,
    precision,
    locale,
    formatOptions,
    invalid,
    prefix,
    suffix,
    hideStepper = false,
    incrementLabel = 'Increment',
    decrementLabel = 'Decrement',
    className,
    id,
    name,
    disabled,
    required,
    readOnly = false,
    placeholder,
    autoComplete = 'off',
    inputMode = 'decimal',
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    onBlur,
    onFocus,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const field = useFieldState({
    id,
    invalid,
    disabled,
    required,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
  });
  const inputRef = useRef<HTMLInputElement>(null);

  const resolvedPrecision =
    precision ?? Math.max(decimalsOf(step), decimalsOf(min ?? 0), decimalsOf(max ?? 0));

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        maximumFractionDigits: resolvedPrecision,
        ...formatOptions,
      }),
    [locale, resolvedPrecision, formatOptions],
  );
  const parse = useMemo(() => createParser(formatter), [formatter]);

  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState<number | null>(() =>
    typeof defaultValue === 'number' && Number.isFinite(defaultValue) ? defaultValue : null,
  );
  const current: number | null = isControlled
    ? typeof value === 'number' && Number.isFinite(value)
      ? value
      : null
    : uncontrolled;

  const [focused, setFocused] = useState(false);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(() => (current === null ? '' : formatter.format(current)));

  useEffect(() => {
    // While the user is typing we keep the raw text so partial input such as
    // "1." or "-" is not rewritten under the cursor. Stepping clears editing,
    // which lets a controlled parent's new value update the display at once.
    if (focused && editing) return;
    setText(current === null ? '' : formatter.format(current));
  }, [current, focused, editing, formatter]);

  const emit = (next: number | null) => {
    if (!isControlled) setUncontrolled(next);
    onValueChange?.(next);
  };

  const constrain = (input: number): number => {
    let result = roundTo(input, resolvedPrecision);
    if (min !== undefined) result = Math.max(min, result);
    if (max !== undefined) result = Math.min(max, result);
    return roundTo(result, resolvedPrecision);
  };

  const applyValue = (candidate: number) => {
    const next = constrain(candidate);
    setEditing(false);
    emit(next);
  };

  const stepBy = (direction: 1 | -1, multiplier = 1) => {
    if (field.disabled || readOnly) return;
    const base =
      typeof current === 'number' && Number.isFinite(current)
        ? current
        : min !== undefined && min > 0
          ? min
          : max !== undefined && max < 0
            ? max
            : 0;
    applyValue(base + direction * step * multiplier);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    setEditing(true);
    setText(raw);
    if (raw.trim() === '') {
      emit(null);
      return;
    }
    const parsed = parse(raw);
    if (!Number.isNaN(parsed)) emit(parsed);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    onFocus?.(event);
    setFocused(true);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    onBlur?.(event);
    setFocused(false);
    setEditing(false);
    const raw = event.target.value;
    if (raw.trim() === '') {
      if (current !== null) emit(null);
      setText('');
      return;
    }
    const parsed = parse(raw);
    if (Number.isNaN(parsed)) {
      setText(current === null ? '' : formatter.format(current));
      return;
    }
    const next = constrain(parsed);
    emit(next);
    setText(formatter.format(next));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || field.disabled || readOnly) return;
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        stepBy(1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        stepBy(-1);
        break;
      case 'PageUp':
        event.preventDefault();
        stepBy(1, 10);
        break;
      case 'PageDown':
        event.preventDefault();
        stepBy(-1, 10);
        break;
      case 'Home':
        if (min !== undefined) {
          event.preventDefault();
          applyValue(min);
        }
        break;
      case 'End':
        if (max !== undefined) {
          event.preventDefault();
          applyValue(max);
        }
        break;
      default:
        break;
    }
  };

  const handleWrapperClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) inputRef.current?.focus();
  };

  const stepperDisabled = field.disabled || readOnly;
  const atMin = min !== undefined && current !== null && current <= min;
  const atMax = max !== undefined && current !== null && current >= max;

  return (
    <div
      className={cx('kern-number-input', !hideStepper && 'kern-number-input--stepper', className)}
      data-size={size}
      data-invalid={field.invalid || undefined}
      data-disabled={field.disabled || undefined}
      data-readonly={readOnly || undefined}
      onClick={handleWrapperClick}
    >
      {prefix != null ? (
        <span className="kern-number-input__affix kern-number-input__affix--prefix">{prefix}</span>
      ) : null}
      <input
        {...rest}
        ref={composeRefs(ref, inputRef)}
        id={field.id}
        type="text"
        role="spinbutton"
        className="kern-number-input__field"
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={text}
        disabled={field.disabled}
        required={field.required}
        readOnly={readOnly}
        aria-valuenow={current !== null ? current : undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={current !== null ? formatter.format(current) : undefined}
        aria-describedby={field.describedBy}
        aria-invalid={field.invalid || undefined}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
      {suffix != null ? (
        <span className="kern-number-input__affix kern-number-input__affix--suffix">{suffix}</span>
      ) : null}
      {hideStepper ? null : (
        <span className="kern-number-input__stepper">
          <button
            type="button"
            className="kern-number-input__step"
            aria-label={incrementLabel}
            disabled={stepperDisabled || atMax}
            onClick={() => stepBy(1)}
          >
            <ChevronIcon direction="up" />
          </button>
          <button
            type="button"
            className="kern-number-input__step"
            aria-label={decrementLabel}
            disabled={stepperDisabled || atMin}
            onClick={() => stepBy(-1)}
          >
            <ChevronIcon direction="down" />
          </button>
        </span>
      )}
      {name ? (
        <input type="hidden" name={name} value={current ?? ''} disabled={field.disabled} />
      ) : null}
    </div>
  );
});

NumberInput.displayName = 'NumberInput';

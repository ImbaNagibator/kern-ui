'use client';

import {
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type TextareaHTMLAttributes,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../Field/context';

export type TextareaSize = 'sm' | 'md' | 'lg';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  /** Control padding and text size. @default 'md' */
  size?: TextareaSize;
  /** Mark the control as invalid. Overrides the state inherited from a `Field`. */
  invalid?: boolean;
  /** Grow and shrink the textarea with its content instead of showing a resize handle. */
  autoResize?: boolean;
  /** Show a character counter. Pair with `maxLength` to display `typed / limit`. */
  showCount?: boolean;
}

function setAutoHeight(node: HTMLTextAreaElement): void {
  node.style.height = 'auto';
  node.style.height = `${node.scrollHeight}px`;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    size = 'md',
    invalid,
    autoResize = false,
    showCount = false,
    className,
    id,
    disabled,
    required,
    readOnly = false,
    value,
    defaultValue,
    onChange,
    maxLength,
    rows = 3,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const fieldProps = useFieldControl();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resolvedId = id ?? fieldProps.id;
  const resolvedDisabled = disabled ?? fieldProps.disabled ?? false;
  const resolvedRequired = required ?? fieldProps.required ?? false;
  const isInvalid =
    invalid ??
    (ariaInvalid === true || ariaInvalid === 'true' || fieldProps['aria-invalid'] === true);
  const describedBy = cx(fieldProps['aria-describedby'], ariaDescribedBy) || undefined;

  const isControlled = value !== undefined;
  const [uncontrolledLength, setUncontrolledLength] = useState(() =>
    defaultValue != null ? String(defaultValue).length : 0,
  );
  const length = isControlled ? String(value ?? '').length : uncontrolledLength;

  useLayoutEffect(() => {
    const node = textareaRef.current;
    if (autoResize && node) setAutoHeight(node);
  }, [autoResize, value]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (!isControlled) setUncontrolledLength(event.target.value.length);
    if (autoResize) setAutoHeight(event.currentTarget);
    onChange?.(event);
  };

  return (
    <div
      className={cx('kern-textarea', className)}
      data-size={size}
      data-invalid={isInvalid || undefined}
      data-disabled={resolvedDisabled || undefined}
      data-auto-resize={autoResize || undefined}
    >
      <textarea
        {...rest}
        ref={composeRefs(ref, textareaRef)}
        id={resolvedId}
        rows={rows}
        maxLength={maxLength}
        className="kern-textarea__field"
        disabled={resolvedDisabled}
        required={resolvedRequired}
        readOnly={readOnly}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-describedby={describedBy}
        aria-invalid={isInvalid || undefined}
      />
      {showCount ? (
        <span className="kern-textarea__count" aria-hidden="true">
          {maxLength != null ? `${length} / ${maxLength}` : length}
        </span>
      ) : null}
    </div>
  );
});

Textarea.displayName = 'Textarea';

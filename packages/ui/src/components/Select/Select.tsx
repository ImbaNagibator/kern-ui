'use client';

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Portal } from '../../primitives/Portal';
import type { Placement } from '../../primitives/floating';
import { useDismiss } from '../../primitives/useDismiss';
import { useFloating } from '../../primitives/useFloating';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import { useFieldState } from '../Field/context';

export interface SelectOption {
  /** Value reported through `onValueChange` and submitted with the form. */
  value: string;
  /** Visible option label, also shown in the trigger when selected. */
  label: ReactNode;
  /** Secondary text rendered under the label inside the listbox. */
  description?: ReactNode;
  /** Disable the option — it stays visible but skipped by clicks and keyboard navigation. */
  disabled?: boolean;
}

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue' | 'onChange' | 'children' | 'type' | 'size'
> {
  /** Options to choose from. */
  options: SelectOption[];
  /** Controlled selected value, or null when nothing is selected. */
  value?: string | null;
  /** Initial selected value for an uncontrolled select. */
  defaultValue?: string | null;
  /** Called with the newly selected value when the user picks an option. */
  onValueChange?: (value: string | null) => void;
  /** Placeholder shown in the trigger when no option is selected. @default 'Select…' */
  placeholder?: string;
  /** Text shown inside the listbox when there are no options. @default 'No options' */
  emptyText?: string;
  /** Trigger height, padding and text size. @default 'md' */
  size?: SelectSize;
  /** Mark the trigger invalid. Overrides the state inherited from a `Field`. */
  invalid?: boolean;
  /** Form field name. Renders a hidden input with the selected value. */
  name?: string;
  /** Controlled open state of the listbox. */
  open?: boolean;
  /** Initial open state for an uncontrolled listbox. @default false */
  defaultOpen?: boolean;
  /** Called when the listbox opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement of the listbox relative to the trigger. @default 'bottom-start' */
  placement?: Placement;
  /** Mark the select as required for assistive technology. */
  required?: boolean;
  /** Additional class names merged onto the trigger button. */
  className?: string;
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Select is a custom single-select listbox on a button trigger. The menu is
 * rendered in a portal, flips and shifts to stay in view, supports full
 * keyboard navigation, exposes `aria-activedescendant`, integrates with Field
 * and submits its value through a hidden input when `name` is set.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    options,
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder = 'Select…',
    emptyText = 'No options',
    size = 'md',
    invalid,
    name,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    placement = 'bottom-start',
    className,
    id,
    disabled,
    required,
    onClick,
    onKeyDown,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const field = useFieldState({
    id,
    invalid,
    disabled,
    required,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
  });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const mergedRef = useMemo(() => composeRefs(ref, triggerRef), [ref]);
  const triggerId = field.id ?? `${generatedId}-trigger`;
  const listboxId = `${generatedId}-listbox`;

  const [selected, setSelected] = useControllableState<string | null>({
    value: valueProp,
    defaultValue: defaultValue ?? null,
    onChange: onValueChange,
  });
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const [activeIndex, setActiveIndex] = useState<number | null>(() => {
    const selectedIndex = options.findIndex((option) => option.value === selected);
    if (selectedIndex >= 0 && !options[selectedIndex]?.disabled) return selectedIndex;
    const first = options.findIndex((option) => !option.disabled);
    return first >= 0 ? first : null;
  });

  const selectedOption = options.find((option) => option.value === selected);

  useEffect(() => {
    if (!open) return;
    setActiveIndex((current) => {
      if (current !== null && options[current] && !options[current].disabled) return current;
      const selectedIndex = options.findIndex((option) => option.value === selected);
      if (selectedIndex >= 0 && !options[selectedIndex]?.disabled) return selectedIndex;
      const first = options.findIndex((option) => !option.disabled);
      return first >= 0 ? first : null;
    });
  }, [open, options, selected]);

  const { setFloating, floatingRef, styles } = useFloating(triggerRef, {
    open,
    placement,
    offset: 6,
    padding: 8,
    matchTriggerWidth: true,
  });

  const dismissRefs = useMemo(() => [triggerRef, floatingRef], [floatingRef]);
  const handleDismiss = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  useDismiss({
    open,
    onDismiss: handleDismiss,
    refs: dismissRefs,
    closeOnEscape: true,
    closeOnPointerDown: true,
  });

  const computeInitialIndex = (mode: 'selected' | 'first' | 'last'): number | null => {
    if (mode === 'selected') {
      const selectedIndex = options.findIndex((option) => option.value === selected);
      if (selectedIndex >= 0 && !options[selectedIndex]?.disabled) return selectedIndex;
    }
    if (mode === 'last') {
      for (let index = options.length - 1; index >= 0; index -= 1) {
        if (!options[index]?.disabled) return index;
      }
      return null;
    }
    const first = options.findIndex((option) => !option.disabled);
    return first >= 0 ? first : null;
  };

  const openList = (mode: 'selected' | 'first' | 'last' = 'selected') => {
    setActiveIndex(computeInitialIndex(mode));
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    setSelected(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const moveActive = (direction: 1 | -1) => {
    if (options.length === 0) return;
    const start = activeIndex ?? (direction > 0 ? -1 : 0);
    for (let step = 1; step <= options.length; step += 1) {
      const index =
        (((start + direction * step) % options.length) + options.length) % options.length;
      if (!options[index]?.disabled) {
        setActiveIndex(index);
        return;
      }
    }
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || field.disabled) return;
    if (open) setOpen(false);
    else openList('selected');
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || field.disabled) return;
    const key = event.key;

    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Home' || key === 'End') {
        event.preventDefault();
        openList(key === 'Home' ? 'first' : key === 'End' ? 'last' : 'selected');
      }
      return;
    }

    switch (key) {
      case 'ArrowDown':
        event.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveActive(-1);
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(computeInitialIndex('first'));
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(computeInitialIndex('last'));
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeIndex !== null) choose(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (!open || activeIndex === null) return;
    const node = document.getElementById(`${listboxId}-option-${activeIndex}`);
    node?.scrollIntoView?.({ block: 'nearest' });
  }, [open, activeIndex, listboxId]);

  const maxHeight = styles.maxHeight !== undefined ? Math.min(Number(styles.maxHeight), 288) : 288;

  return (
    <>
      <button
        {...rest}
        ref={mergedRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={
          open && activeIndex !== null ? `${listboxId}-option-${activeIndex}` : undefined
        }
        aria-describedby={field.describedBy}
        aria-invalid={field.invalid || undefined}
        aria-required={field.required || undefined}
        disabled={field.disabled}
        className={cx('kern-select', className)}
        data-size={size}
        data-invalid={field.invalid || undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <span className="kern-select__value" data-placeholder={selectedOption ? undefined : 'true'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="kern-select__chevron" aria-hidden="true">
          <ChevronIcon />
        </span>
      </button>
      {name ? (
        <input type="hidden" name={name} value={selected ?? ''} disabled={field.disabled} />
      ) : null}
      {open ? (
        <Portal>
          <div
            ref={setFloating}
            id={listboxId}
            role="listbox"
            className="kern-select__listbox"
            style={{ ...styles, maxHeight }}
            tabIndex={-1}
          >
            {options.length === 0 ? (
              <div className="kern-select__empty">{emptyText}</div>
            ) : (
              options.map((option, index) => (
                <div
                  key={option.value}
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={option.value === selected}
                  aria-disabled={option.disabled || undefined}
                  className="kern-select__option"
                  data-active={index === activeIndex || undefined}
                  data-disabled={option.disabled || undefined}
                  onPointerMove={() => {
                    if (!option.disabled) setActiveIndex(index);
                  }}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    if (!option.disabled) choose(index);
                  }}
                >
                  <span className="kern-select__option-label">{option.label}</span>
                  {option.description !== undefined ? (
                    <span className="kern-select__description">{option.description}</span>
                  ) : null}
                </div>
              ))
            )}
          </div>
        </Portal>
      ) : null}
    </>
  );
});

Select.displayName = 'Select';

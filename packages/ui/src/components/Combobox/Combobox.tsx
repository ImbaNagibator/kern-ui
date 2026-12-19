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
  type ChangeEvent,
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
import { Spinner } from '../Spinner/Spinner';

export interface ComboboxOption {
  /** Value reported through `onValueChange` and submitted with the form. */
  value: string;
  /** Visible option label. Used for client-side filtering when `filter` is enabled. */
  label: string;
  /** Secondary text rendered under the label inside the listbox. */
  description?: ReactNode;
  /** Disable the option — it stays visible but skipped by clicks and keyboard navigation. */
  disabled?: boolean;
}

export interface ComboboxProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'defaultValue' | 'onChange' | 'children' | 'type' | 'size'
> {
  /** Options available to pick from. With async search, pass the already filtered list and `filter={false}`. */
  options: ComboboxOption[];
  /** Controlled selected value, or null when nothing is selected. */
  value?: string | null;
  /** Initial selected value for an uncontrolled combobox. */
  defaultValue?: string | null;
  /** Called with the newly selected value when the user picks an option. */
  onValueChange?: (value: string | null) => void;
  /** Controlled text in the search field. */
  searchValue?: string;
  /** Initial search text for an uncontrolled search field. @default '' */
  defaultSearchValue?: string;
  /** Called whenever the search text changes. Pair with `filter={false}` for server-side search. */
  onSearchChange?: (search: string) => void;
  /** Filter options by the search text on the client. Set false when options are already filtered. @default true */
  filter?: boolean;
  /** Show a spinner in the search row and mark the search input busy while results load. */
  loading?: boolean;
  /** Text shown inside the listbox when no option matches. @default 'No results found.' */
  emptyText?: string;
  /** Placeholder shown in the trigger when no option is selected. @default 'Select…' */
  placeholder?: string;
  /** Placeholder for the search input inside the popup. @default 'Search…' */
  searchPlaceholder?: string;
  /** Accessible label for the search input inside the popup. @default 'Search options' */
  searchLabel?: string;
  /** Show a clear button on the trigger while an option is selected. */
  clearable?: boolean;
  /** Accessible label for the clear button. @default 'Clear selection' */
  clearLabel?: string;
  /** Trigger height, padding and text size. @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Mark the trigger invalid. Overrides the state inherited from a `Field`. */
  invalid?: boolean;
  /** Form field name. Renders a hidden input with the selected value. */
  name?: string;
  /** Controlled open state of the popup. */
  open?: boolean;
  /** Initial open state for an uncontrolled popup. @default false */
  defaultOpen?: boolean;
  /** Called when the popup opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement of the popup relative to the trigger. @default 'bottom-start' */
  placement?: Placement;
  /** Mark the combobox as required for assistive technology. */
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

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M2.5 2.5l7 7m0-7l-7 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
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

/**
 * Combobox is a searchable single-select: a trigger opens a popup with a search
 * field and a filtered listbox. It supports client-side filtering or external
 * search (`onSearchChange` with `filter={false}` and `loading`), full keyboard
 * navigation, a clear button, Field validation wiring and form submission.
 */
export const Combobox = forwardRef<HTMLButtonElement, ComboboxProps>(function Combobox(
  {
    options,
    value: valueProp,
    defaultValue,
    onValueChange,
    searchValue,
    defaultSearchValue = '',
    onSearchChange,
    filter = true,
    loading = false,
    emptyText = 'No results found.',
    placeholder = 'Select…',
    searchPlaceholder = 'Search…',
    searchLabel = 'Search options',
    clearable = false,
    clearLabel = 'Clear selection',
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
  const mergedTriggerRef = useMemo(() => composeRefs(ref, triggerRef), [ref]);
  const searchInputRef = useRef<HTMLInputElement>(null);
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
  const [search, setSearch] = useControllableState<string>({
    value: searchValue,
    defaultValue: defaultSearchValue,
    onChange: onSearchChange,
  });

  const normalizedSearch = search.trim().toLowerCase();
  const visibleOptions =
    filter && normalizedSearch
      ? options.filter((option) => option.label.toLowerCase().includes(normalizedSearch))
      : options;

  const selectedOption = options.find((option) => option.value === selected);

  const [activeIndex, setActiveIndex] = useState<number | null>(() => {
    const selectedIndex = options.findIndex((option) => option.value === selected);
    if (selectedIndex >= 0 && !options[selectedIndex]?.disabled) return selectedIndex;
    const first = options.findIndex((option) => !option.disabled);
    return first >= 0 ? first : null;
  });

  useEffect(() => {
    if (!open) return;
    setActiveIndex((current) => {
      if (current !== null && visibleOptions[current] && !visibleOptions[current].disabled) {
        return current;
      }
      const selectedIndex = visibleOptions.findIndex((option) => option.value === selected);
      if (selectedIndex >= 0 && !visibleOptions[selectedIndex]?.disabled) return selectedIndex;
      const first = visibleOptions.findIndex((option) => !option.disabled);
      return first >= 0 ? first : null;
    });
  }, [open, visibleOptions, selected]);

  const { setFloating, floatingRef, floatingElement, styles } = useFloating(triggerRef, {
    open,
    placement,
    offset: 6,
    padding: 8,
    matchTriggerWidth: true,
  });

  const dismissRefs = useMemo(() => [triggerRef, floatingRef], [floatingRef]);
  const handleDismiss = useCallback(
    (reason: 'escape' | 'outside') => {
      setOpen(false);
      if (reason === 'escape') triggerRef.current?.focus();
    },
    [setOpen],
  );

  useDismiss({
    open,
    onDismiss: handleDismiss,
    refs: dismissRefs,
    closeOnEscape: true,
    closeOnPointerDown: true,
  });

  useEffect(() => {
    if (!open || !floatingElement) return;
    searchInputRef.current?.focus();
  }, [open, floatingElement]);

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

  const openPopup = (mode: 'selected' | 'first' | 'last' = 'selected') => {
    if (search !== '') setSearch('');
    setActiveIndex(computeInitialIndex(mode));
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = visibleOptions[index];
    if (!option || option.disabled) return;
    setSelected(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const moveActive = (direction: 1 | -1) => {
    if (visibleOptions.length === 0) return;
    const start = activeIndex ?? (direction > 0 ? -1 : 0);
    for (let step = 1; step <= visibleOptions.length; step += 1) {
      const index =
        (((start + direction * step) % visibleOptions.length) + visibleOptions.length) %
        visibleOptions.length;
      if (!visibleOptions[index]?.disabled) {
        setActiveIndex(index);
        return;
      }
    }
  };

  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || field.disabled) return;
    if (open) setOpen(false);
    else openPopup('selected');
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || field.disabled) return;
    if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      openPopup('selected');
    }
  };

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setSearch(next);
    const normalized = next.trim().toLowerCase();
    const nextVisible =
      filter && normalized
        ? options.filter((option) => option.label.toLowerCase().includes(normalized))
        : options;
    const first = nextVisible.findIndex((option) => !option.disabled);
    setActiveIndex(first >= 0 ? first : null);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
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
        setActiveIndex(computeFirstVisible());
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(computeLastVisible());
        break;
      case 'Enter': {
        event.preventDefault();
        if (activeIndex !== null) choose(activeIndex);
        break;
      }
      case 'Escape':
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        break;
    }
  };

  function computeFirstVisible(): number | null {
    const first = visibleOptions.findIndex((option) => !option.disabled);
    return first >= 0 ? first : null;
  }

  function computeLastVisible(): number | null {
    for (let index = visibleOptions.length - 1; index >= 0; index -= 1) {
      if (!visibleOptions[index]?.disabled) return index;
    }
    return null;
  }

  useEffect(() => {
    if (!open || activeIndex === null) return;
    const node = document.getElementById(`${listboxId}-option-${activeIndex}`);
    node?.scrollIntoView?.({ block: 'nearest' });
  }, [open, activeIndex, listboxId]);

  const showClear = clearable && Boolean(selectedOption) && !field.disabled;
  const maxHeight = styles.maxHeight !== undefined ? Math.min(Number(styles.maxHeight), 320) : 320;
  const activeOption = activeIndex !== null ? visibleOptions[activeIndex] : undefined;

  return (
    <>
      <span className="kern-combobox" data-clearable={showClear || undefined}>
        <button
          {...rest}
          ref={mergedTriggerRef}
          id={triggerId}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listboxId : undefined}
          aria-describedby={field.describedBy}
          aria-invalid={field.invalid || undefined}
          aria-required={field.required || undefined}
          disabled={field.disabled}
          className={cx('kern-select', 'kern-combobox__trigger', className)}
          data-size={size}
          data-invalid={field.invalid || undefined}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
        >
          <span
            className="kern-select__value"
            data-placeholder={selectedOption ? undefined : 'true'}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className="kern-select__chevron" aria-hidden="true">
            <ChevronIcon />
          </span>
        </button>
        {showClear ? (
          <button
            type="button"
            className="kern-combobox__clear"
            aria-label={clearLabel}
            onClick={() => {
              setSelected(null);
              triggerRef.current?.focus();
            }}
          >
            <ClearIcon />
          </button>
        ) : null}
      </span>
      {name ? (
        <input type="hidden" name={name} value={selected ?? ''} disabled={field.disabled} />
      ) : null}
      {open ? (
        <Portal>
          <div
            ref={setFloating}
            className="kern-combobox__content"
            style={{ ...styles, maxHeight }}
          >
            <div className="kern-combobox__search">
              <span className="kern-combobox__search-icon" aria-hidden="true">
                <SearchIcon />
              </span>
              <input
                ref={searchInputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={
                  activeOption !== undefined ? `${listboxId}-option-${activeIndex}` : undefined
                }
                aria-label={searchLabel}
                aria-busy={loading || undefined}
                className="kern-combobox__input"
                placeholder={searchPlaceholder}
                value={search}
                autoComplete="off"
                spellCheck={false}
                onChange={handleSearchChange}
                onKeyDown={handleInputKeyDown}
              />
              {loading ? (
                <Spinner size="sm" label={null} className="kern-combobox__spinner" />
              ) : null}
            </div>
            <div id={listboxId} role="listbox" className="kern-combobox__listbox">
              {visibleOptions.length === 0 ? (
                loading ? null : (
                  <div className="kern-combobox__empty">{emptyText}</div>
                )
              ) : (
                visibleOptions.map((option, index) => (
                  <div
                    key={option.value}
                    id={`${listboxId}-option-${index}`}
                    role="option"
                    aria-selected={option.value === selected}
                    aria-disabled={option.disabled || undefined}
                    className="kern-select__option kern-combobox__option"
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
                    <span className="kern-combobox__option-text">
                      <span className="kern-select__option-label">{option.label}</span>
                      {option.description !== undefined ? (
                        <span className="kern-select__description">{option.description}</span>
                      ) : null}
                    </span>
                    {option.value === selected ? (
                      <span className="kern-combobox__check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </div>
        </Portal>
      ) : null}
    </>
  );
});

Combobox.displayName = 'Combobox';

'use client';

import {
  forwardRef,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { Input, type InputProps } from '../Input';
import { Spinner } from '../Spinner/Spinner';

export interface SearchInputProps extends Omit<InputProps, 'type' | 'prefix'> {
  /** Called with the current text when the user presses Enter. When omitted, Enter keeps its native form-submit behaviour. */
  onSearch?: (value: string) => void;
  /** Show a spinner inside the field and set aria-busy while a search is in flight. */
  loading?: boolean;
  /** Render a clear button while there is a value — clicking it or pressing Escape clears the field. @default true */
  clearable?: boolean;
  /** Accessible label for the clear button. @default 'Clear' */
  clearLabel?: string;
  /** Content rendered before the text. Defaults to a search icon, replaced by a spinner while loading. */
  prefix?: ReactNode;
  /** Additional class names merged onto the input wrapper. */
  className?: string;
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * SearchInput is Input with a search icon, a loading spinner, a clear button
 * and Enter-to-search. It works controlled or uncontrolled; Escape or the clear
 * button empties the field and returns focus to the input.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  {
    onSearch,
    loading = false,
    clearable = true,
    clearLabel = 'Clear',
    prefix,
    className,
    value,
    defaultValue,
    onChange,
    onClear,
    onKeyDown,
    enterKeyHint = 'search',
    ...rest
  },
  ref,
) {
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState(() =>
    defaultValue != null ? String(defaultValue) : '',
  );
  const current = isControlled ? String(value ?? '') : uncontrolled;
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setUncontrolled(event.target.value);
    onChange?.(event);
  };

  const handleClear = () => {
    if (!isControlled) setUncontrolled('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'Enter' && onSearch && !event.nativeEvent.isComposing) {
      event.preventDefault();
      onSearch(current);
      return;
    }
    if (event.key === 'Escape' && clearable && current !== '') {
      event.preventDefault();
      handleClear();
    }
  };

  const leading = loading ? (
    <Spinner size="sm" label={null} className="kern-search-input__spinner" />
  ) : (
    (prefix ?? <SearchIcon />)
  );

  return (
    <Input
      {...rest}
      ref={composeRefs(ref, inputRef)}
      type="search"
      className={cx('kern-search-input', className)}
      value={current}
      onChange={handleChange}
      onClear={handleClear}
      clearable={clearable}
      clearLabel={clearLabel}
      prefix={leading}
      aria-busy={loading || undefined}
      enterKeyHint={enterKeyHint}
      onKeyDown={handleKeyDown}
    />
  );
});

SearchInput.displayName = 'SearchInput';

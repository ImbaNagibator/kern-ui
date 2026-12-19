'use client';

import { forwardRef, type ChangeEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { useFieldGroupControl } from '../Field/context';
import { useToggleGroupContext } from './context';

export interface ToggleGroupItemProps {
  /** Value reported and submitted when this item is active. */
  value: string;
  /** Visible label text. Omit for icon-only items and pass `aria-label` instead. */
  children?: ReactNode;
  /** Decorative icon rendered before the label. */
  icon?: ReactNode;
  /** Accessible name for icon-only items. */
  'aria-label'?: string;
  /** Disable this item only. */
  disabled?: boolean;
  /** Additional class names merged onto the item label. */
  className?: string;
}

/**
 * ToggleGroupItem is one option inside a `ToggleGroup`. It renders a native
 * radio or checkbox input for its group's selection mode, styled as a button.
 */
export const ToggleGroupItem = forwardRef<HTMLLabelElement, ToggleGroupItemProps>(
  function ToggleGroupItem(
    { value, children, icon, 'aria-label': ariaLabel, disabled, className },
    ref,
  ) {
    const group = useToggleGroupContext();
    const field = useFieldGroupControl();

    if (!group) {
      throw new Error('Kern UI: <ToggleGroupItem> must be rendered inside <ToggleGroup>.');
    }

    const isDisabled = field.disabled ?? disabled ?? false;
    const isSelected = group.selected.includes(value);
    const isSingle = group.type === 'single';
    const isRequired = Boolean(field.required);
    // Same rule as CheckboxGroup: native `required` on several unnamed checkboxes
    // would demand every one of them, so unnamed multiple groups use aria-required.
    const useNativeRequired = isRequired && (isSingle || Boolean(group.name));
    const useAriaRequired = isRequired && !isSingle && !group.name;

    const handleChange = (_event: ChangeEvent<HTMLInputElement>) => {
      group.select(value);
    };

    const moveFocus = (event: KeyboardEvent<HTMLInputElement>, key: string) => {
      const root = event.currentTarget.closest('.kern-toggle-group');
      const inputs = Array.from(
        root?.querySelectorAll<HTMLInputElement>('.kern-toggle-group__input:not(:disabled)') ?? [],
      );
      const index = inputs.indexOf(event.currentTarget);
      if (index < 0 || inputs.length === 0) return;

      let next = index;
      if (key === 'Home') next = 0;
      else if (key === 'End') next = inputs.length - 1;
      else if (key === 'ArrowRight' || key === 'ArrowDown') next = (index + 1) % inputs.length;
      else next = (index - 1 + inputs.length) % inputs.length;

      const target = inputs[next];
      if (!target) return;
      target.focus();
      if (isSingle) group.select(target.value);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (isDisabled) return;
      if (isSingle) {
        // Native radio groups already handle arrow keys; add Home/End.
        if (event.key === 'Home' || event.key === 'End') {
          event.preventDefault();
          moveFocus(event, event.key);
        }
        return;
      }
      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowDown' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'Home' ||
        event.key === 'End'
      ) {
        event.preventDefault();
        moveFocus(event, event.key);
      }
    };

    return (
      <label
        ref={ref}
        className={cx('kern-toggle-group__item', className)}
        data-disabled={isDisabled || undefined}
        data-selected={isSelected || undefined}
      >
        <input
          type={isSingle ? 'radio' : 'checkbox'}
          className="kern-toggle-group__input kern-sr-only"
          name={group.name}
          value={value}
          checked={isSelected}
          disabled={isDisabled}
          required={useNativeRequired}
          aria-required={useAriaRequired || undefined}
          aria-label={ariaLabel}
          aria-describedby={field['aria-describedby']}
          aria-invalid={field['aria-invalid']}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <span className="kern-toggle-group__content">
          {icon !== undefined ? (
            <span className="kern-toggle-group__icon" aria-hidden="true">
              {icon}
            </span>
          ) : null}
          {children !== undefined && children !== null && children !== '' ? (
            <span className="kern-toggle-group__label">{children}</span>
          ) : null}
        </span>
      </label>
    );
  },
);

ToggleGroupItem.displayName = 'ToggleGroupItem';

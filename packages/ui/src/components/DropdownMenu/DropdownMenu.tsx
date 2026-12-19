'use client';

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Portal } from '../../primitives/Portal';
import { Slot } from '../../primitives/Slot';
import type { Placement } from '../../primitives/floating';
import { useDismiss } from '../../primitives/useDismiss';
import { useFloating } from '../../primitives/useFloating';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';
import {
  DropdownMenuContext,
  useDropdownMenuContext,
  type DropdownMenuContextValue,
} from './context';

export interface DropdownMenuProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for an uncontrolled menu. @default false */
  defaultOpen?: boolean;
  /** Called with the next open state whenever the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred placement of the menu relative to the trigger. @default 'bottom-start' */
  placement?: Placement;
  /** Gap between the trigger and the menu in pixels. @default 6 */
  offset?: number;
  /** Minimum gap kept between the menu and the viewport edges in pixels. @default 8 */
  padding?: number;
  /** `DropdownMenuTrigger`, `DropdownMenuContent` and their children. */
  children: ReactNode;
}

/**
 * DropdownMenu is an accessible action menu anchored to a trigger. Compose it
 * from `DropdownMenuTrigger`, `DropdownMenuContent` and items, labels, groups,
 * separators, checkbox items and radio groups. Navigation uses Arrow keys,
 * Home/End and typeahead; Escape closes the menu and returns focus to the
 * trigger.
 */
export function DropdownMenu({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom-start',
  offset = 6,
  padding = 8,
  children,
}: DropdownMenuProps) {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const baseId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openFocusRef = useRef<'first' | 'last' | null>(null);

  const context = useMemo<DropdownMenuContextValue>(
    () => ({
      open,
      setOpen,
      triggerRef,
      triggerId: `${baseId}-trigger`,
      contentId: `${baseId}-menu`,
      placement,
      offset,
      padding,
      openFocusRef,
    }),
    [open, setOpen, baseId, placement, offset, padding],
  );

  return <DropdownMenuContext.Provider value={context}>{children}</DropdownMenuContext.Provider>;
}

export interface DropdownMenuTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Render the single child element instead of a `<button>`, merging trigger props and ref into it. */
  asChild?: boolean;
}

export const DropdownMenuTrigger = forwardRef<HTMLButtonElement, DropdownMenuTriggerProps>(
  function DropdownMenuTrigger(
    { asChild = false, onClick, onKeyDown, id, type, children, ...rest },
    ref,
  ) {
    const context = useDropdownMenuContext('DropdownMenuTrigger');

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (!context.open) context.openFocusRef.current = 'first';
      context.setOpen(!context.open);
    };

    const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        context.openFocusRef.current = event.key === 'ArrowDown' ? 'first' : 'last';
        context.setOpen(true);
      }
    };

    const sharedProps = {
      ...rest,
      id: id ?? context.triggerId,
      'aria-haspopup': 'menu' as const,
      'aria-expanded': context.open,
      'aria-controls': context.open ? context.contentId : undefined,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
    };

    if (asChild) {
      return (
        <Slot ref={composeRefs(ref, context.triggerRef)} {...sharedProps}>
          {children}
        </Slot>
      );
    }

    return (
      <button ref={composeRefs(ref, context.triggerRef)} type={type ?? 'button'} {...sharedProps}>
        {children}
      </button>
    );
  },
);

DropdownMenuTrigger.displayName = 'DropdownMenuTrigger';

const MENU_ITEM_SELECTOR = '[data-kern-menu-item]:not([data-disabled])';

export interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Close the menu when Escape is pressed. @default true */
  closeOnEscape?: boolean;
  /** Close the menu when the pointer goes down outside the trigger and content. @default true */
  closeOnOutsideClick?: boolean;
}

export const DropdownMenuContent = forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  function DropdownMenuContent(
    { className, children, closeOnEscape = true, closeOnOutsideClick = true, onKeyDown, ...rest },
    ref,
  ) {
    const context = useDropdownMenuContext('DropdownMenuContent');
    const { setFloating, floatingRef, floatingElement, styles } = useFloating(context.triggerRef, {
      open: context.open,
      placement: context.placement,
      offset: context.offset,
      padding: context.padding,
    });

    const dismissRefs = useMemo(
      () => [context.triggerRef, floatingRef],
      [context.triggerRef, floatingRef],
    );

    const handleDismiss = useCallback(
      (reason: 'escape' | 'outside') => {
        context.setOpen(false);
        if (reason === 'escape') context.triggerRef.current?.focus();
      },
      [context],
    );

    useDismiss({
      open: context.open,
      onDismiss: handleDismiss,
      refs: dismissRefs,
      closeOnEscape,
      closeOnPointerDown: closeOnOutsideClick,
    });

    const typeaheadRef = useRef({ buffer: '', timer: undefined as number | undefined });
    const { open: isOpen, openFocusRef } = context;

    useEffect(() => {
      if (!isOpen || !floatingElement) return;
      const items = Array.from(floatingElement.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR));
      const target = openFocusRef.current === 'last' ? items[items.length - 1] : items[0];
      openFocusRef.current = null;
      target?.focus();
      const typeahead = typeaheadRef.current;
      return () => {
        window.clearTimeout(typeahead.timer);
      };
    }, [isOpen, floatingElement, openFocusRef]);

    const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || !floatingElement) return;

      if (event.key === 'Tab') {
        context.setOpen(false);
        return;
      }

      const items = Array.from(floatingElement.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR));
      if (items.length === 0) return;
      const currentIndex = items.findIndex((item) => item === document.activeElement);

      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Home' ||
        event.key === 'End'
      ) {
        event.preventDefault();
        let nextIndex: number;
        if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = items.length - 1;
        else if (event.key === 'ArrowDown')
          nextIndex = (currentIndex + 1 + items.length) % items.length;
        else nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        items[nextIndex]?.focus();
        return;
      }

      if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const state = typeaheadRef.current;
        window.clearTimeout(state.timer);
        state.buffer += event.key.toLowerCase();
        state.timer = window.setTimeout(() => {
          state.buffer = '';
        }, 600);
        const search = state.buffer;
        const ordered = [...items.slice(currentIndex + 1), ...items.slice(0, currentIndex + 1)];
        const match = ordered.find((item) =>
          (item.textContent ?? '').trim().toLowerCase().startsWith(search),
        );
        if (match) {
          event.preventDefault();
          match.focus();
        }
      }
    };

    const mergedRef = useMemo(() => composeRefs(ref, setFloating), [ref, setFloating]);

    if (!context.open) return null;

    return (
      <Portal>
        <div
          {...rest}
          ref={mergedRef}
          id={context.contentId}
          role="menu"
          aria-labelledby={context.triggerId}
          className={cx('kern-dropdown-menu', className)}
          style={{ ...styles, ...rest.style }}
          onKeyDown={handleKeyDown}
        >
          {children}
        </div>
      </Portal>
    );
  },
);

DropdownMenuContent.displayName = 'DropdownMenuContent';

export interface DropdownMenuSelectEvent {
  readonly defaultPrevented: boolean;
  preventDefault: () => void;
}

function createSelectEvent(): DropdownMenuSelectEvent {
  let prevented = false;
  return {
    get defaultPrevented() {
      return prevented;
    },
    preventDefault() {
      prevented = true;
    },
  };
}

function closeMenu(context: DropdownMenuContextValue): void {
  context.setOpen(false);
  context.triggerRef.current?.focus();
}

export interface DropdownMenuItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onSelect'
> {
  /** Called when the item is activated. Call `preventDefault()` to keep the menu open. */
  onSelect?: (event: DropdownMenuSelectEvent) => void;
  /** Style the item as a destructive action (danger colour). */
  destructive?: boolean;
  /** Decorative icon rendered before the label. */
  icon?: ReactNode;
  /** Shortcut hint rendered on the trailing edge, for example `⌘K`. */
  shortcut?: ReactNode;
  /** Disable the item — it is skipped by clicks and keyboard navigation. */
  disabled?: boolean;
}

export const DropdownMenuItem = forwardRef<HTMLButtonElement, DropdownMenuItemProps>(
  function DropdownMenuItem(
    {
      className,
      children,
      destructive = false,
      icon,
      shortcut,
      disabled = false,
      onSelect,
      onClick,
      type,
      ...rest
    },
    ref,
  ) {
    const context = useDropdownMenuContext('DropdownMenuItem');

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented || disabled) return;
      const selectEvent = createSelectEvent();
      onSelect?.(selectEvent);
      if (!selectEvent.defaultPrevented) closeMenu(context);
    };

    return (
      <button
        {...rest}
        ref={ref}
        type={type ?? 'button'}
        role="menuitem"
        tabIndex={-1}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        data-kern-menu-item=""
        data-disabled={disabled ? 'true' : undefined}
        className={cx(
          'kern-dropdown-menu__item',
          destructive && 'kern-dropdown-menu__item--destructive',
          className,
        )}
        onClick={handleClick}
      >
        {icon !== undefined ? (
          <span className="kern-dropdown-menu__icon" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <span className="kern-dropdown-menu__label">{children}</span>
        {shortcut !== undefined ? (
          <span className="kern-dropdown-menu__shortcut">{shortcut}</span>
        ) : null}
      </button>
    );
  },
);

DropdownMenuItem.displayName = 'DropdownMenuItem';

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

export interface DropdownMenuCheckboxItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onChange' | 'children' | 'role'
> {
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state for an uncontrolled item. @default false */
  defaultChecked?: boolean;
  /** Called with the next checked state when the item is activated. */
  onCheckedChange?: (checked: boolean) => void;
  /** Disable the item. */
  disabled?: boolean;
  children?: ReactNode;
}

export const DropdownMenuCheckboxItem = forwardRef<
  HTMLButtonElement,
  DropdownMenuCheckboxItemProps
>(function DropdownMenuCheckboxItem(
  {
    className,
    children,
    checked: checkedProp,
    defaultChecked = false,
    onCheckedChange,
    disabled = false,
    onClick,
    type,
    ...rest
  },
  ref,
) {
  const context = useDropdownMenuContext('DropdownMenuCheckboxItem');
  const [checked, setChecked] = useControllableState<boolean>({
    value: checkedProp,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) return;
    setChecked(!checked);
    closeMenu(context);
  };

  return (
    <button
      {...rest}
      ref={ref}
      type={type ?? 'button'}
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={-1}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      data-kern-menu-item=""
      data-disabled={disabled ? 'true' : undefined}
      className={cx('kern-dropdown-menu__item', className)}
      onClick={handleClick}
    >
      <span className="kern-dropdown-menu__indicator" aria-hidden="true">
        {checked ? <CheckIcon /> : null}
      </span>
      <span className="kern-dropdown-menu__label">{children}</span>
    </button>
  );
});

DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

interface MenuRadioGroupContextValue {
  value: string | undefined;
  select: (value: string) => void;
}

const MenuRadioGroupContext = createContext<MenuRadioGroupContextValue | null>(null);

export interface DropdownMenuRadioGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for an uncontrolled group. */
  defaultValue?: string;
  /** Called with the newly selected value when a radio item is activated. */
  onValueChange?: (value: string) => void;
}

export const DropdownMenuRadioGroup = forwardRef<HTMLDivElement, DropdownMenuRadioGroupProps>(
  function DropdownMenuRadioGroup(
    { className, children, value, defaultValue, onValueChange, ...rest },
    ref,
  ) {
    const [uncontrolled, setUncontrolled] = useState<string | undefined>(defaultValue);
    const selected = value !== undefined ? value : uncontrolled;

    const contextValue = useMemo<MenuRadioGroupContextValue>(
      () => ({
        value: selected,
        select: (next) => {
          if (value === undefined) setUncontrolled(next);
          onValueChange?.(next);
        },
      }),
      [selected, value, onValueChange],
    );

    return (
      <div {...rest} ref={ref} role="group" className={cx('kern-dropdown-menu__group', className)}>
        <MenuRadioGroupContext.Provider value={contextValue}>
          {children}
        </MenuRadioGroupContext.Provider>
      </div>
    );
  },
);

DropdownMenuRadioGroup.displayName = 'DropdownMenuRadioGroup';

export interface DropdownMenuRadioItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'children' | 'role'
> {
  /** Value this item selects in the surrounding `DropdownMenuRadioGroup`. */
  value: string;
  /** Disable the item. */
  disabled?: boolean;
  children?: ReactNode;
}

export const DropdownMenuRadioItem = forwardRef<HTMLButtonElement, DropdownMenuRadioItemProps>(
  function DropdownMenuRadioItem(
    { className, children, value, disabled = false, onClick, type, ...rest },
    ref,
  ) {
    const context = useDropdownMenuContext('DropdownMenuRadioItem');
    const group = useContext(MenuRadioGroupContext);
    if (!group) {
      throw new Error(
        'Kern UI: <DropdownMenuRadioItem> must be rendered inside <DropdownMenuRadioGroup>.',
      );
    }
    const checked = group.value === value;

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented || disabled) return;
      group.select(value);
      closeMenu(context);
    };

    return (
      <button
        {...rest}
        ref={ref}
        type={type ?? 'button'}
        role="menuitemradio"
        aria-checked={checked}
        tabIndex={-1}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        data-kern-menu-item=""
        data-disabled={disabled ? 'true' : undefined}
        className={cx('kern-dropdown-menu__item', className)}
        onClick={handleClick}
      >
        <span className="kern-dropdown-menu__indicator" aria-hidden="true">
          {checked ? <CheckIcon /> : null}
        </span>
        <span className="kern-dropdown-menu__label">{children}</span>
      </button>
    );
  },
);

DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem';

export interface DropdownMenuLabelProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export const DropdownMenuLabel = forwardRef<HTMLDivElement, DropdownMenuLabelProps>(
  function DropdownMenuLabel({ className, children, ...rest }, ref) {
    return (
      <div {...rest} ref={ref} className={cx('kern-dropdown-menu__label-block', className)}>
        {children}
      </div>
    );
  },
);

DropdownMenuLabel.displayName = 'DropdownMenuLabel';

export interface DropdownMenuGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export const DropdownMenuGroup = forwardRef<HTMLDivElement, DropdownMenuGroupProps>(
  function DropdownMenuGroup({ className, children, ...rest }, ref) {
    return (
      <div {...rest} ref={ref} role="group" className={cx('kern-dropdown-menu__group', className)}>
        {children}
      </div>
    );
  },
);

DropdownMenuGroup.displayName = 'DropdownMenuGroup';

export type DropdownMenuSeparatorProps = HTMLAttributes<HTMLDivElement>;

export const DropdownMenuSeparator = forwardRef<HTMLDivElement, DropdownMenuSeparatorProps>(
  function DropdownMenuSeparator({ className, ...rest }, ref) {
    return (
      <div
        {...rest}
        ref={ref}
        role="separator"
        className={cx('kern-dropdown-menu__separator', className)}
      />
    );
  },
);

DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

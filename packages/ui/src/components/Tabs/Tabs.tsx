'use client';

import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useMemo,
  useRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { composeRefs } from '../../utils/composeRefs';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../utils/useControllableState';

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsActivationMode = 'automatic' | 'manual';

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
  orientation: TabsOrientation;
  activationMode: TabsActivationMode;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext(component: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) throw new Error(`Kern UI: <${component}> must be rendered inside <Tabs>.`);
  return context;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled value of the active tab. */
  value?: string;
  /** Initial active tab value for an uncontrolled tab set. @default '' */
  defaultValue?: string;
  /** Called with the next active tab value whenever the user selects a tab. */
  onValueChange?: (value: string) => void;
  /** Layout direction used for the tab list and arrow-key navigation. @default 'horizontal' */
  orientation?: TabsOrientation;
  /** Whether moving focus with arrow keys also selects the tab or waits for Enter/Space. @default 'automatic' */
  activationMode?: TabsActivationMode;
  children?: ReactNode;
}

/**
 * Tabs switch between panels of content. It composes `TabsList`, `TabsTrigger`
 * and `TabsContent`; triggers use roving tabindex, arrow keys and Home/End move
 * between enabled triggers (selecting automatically by default), and each panel
 * is wired to its trigger with ARIA ids.
 */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  {
    value,
    defaultValue = '',
    onValueChange,
    orientation = 'horizontal',
    activationMode = 'automatic',
    className,
    children,
    ...rest
  },
  ref,
) {
  const [current, setCurrent] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const baseId = useId();

  const context = useMemo<TabsContextValue>(
    () => ({
      value: current,
      setValue: setCurrent,
      baseId,
      orientation,
      activationMode,
    }),
    [current, setCurrent, baseId, orientation, activationMode],
  );

  return (
    <TabsContext.Provider value={context}>
      <div
        ref={ref}
        className={cx('kern-tabs', className)}
        data-orientation={orientation}
        {...rest}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
});

Tabs.displayName = 'Tabs';

export type TabsListProps = HTMLAttributes<HTMLDivElement>;

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { className, onKeyDown, ...rest },
  ref,
) {
  const context = useTabsContext('TabsList');
  const listRef = useRef<HTMLDivElement | null>(null);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const supported = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!supported.includes(event.key)) return;
    const root = listRef.current;
    if (!root) return;
    const tabs = Array.from(
      root.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'),
    );
    if (tabs.length === 0) return;
    const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
    let next = index;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = index < 0 ? 0 : (index + 1) % tabs.length;
    } else {
      next = index <= 0 ? tabs.length - 1 : index - 1;
    }

    event.preventDefault();
    const target = tabs[next];
    if (!target) return;
    target.focus();
    if (context.activationMode === 'automatic') {
      const nextValue = target.getAttribute('data-value');
      if (nextValue !== null) context.setValue(nextValue);
    }
  };

  return (
    <div
      {...rest}
      ref={composeRefs(ref, listRef)}
      role="tablist"
      aria-orientation={context.orientation}
      className={cx('kern-tabs__list', className)}
      data-orientation={context.orientation}
      onKeyDown={handleKeyDown}
    />
  );
});

TabsList.displayName = 'TabsList';

export interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Value that links this trigger to its `TabsContent` panel. */
  value: string;
}

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(function TabsTrigger(
  { value, className, onClick, type, children, ...rest },
  ref,
) {
  const context = useTabsContext('TabsTrigger');
  const selected = context.value === value;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    context.setValue(value);
  };

  return (
    <button
      {...rest}
      ref={ref}
      type={type ?? 'button'}
      role="tab"
      id={`${context.baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${context.baseId}-panel-${value}`}
      data-value={value}
      data-state={selected ? 'active' : 'inactive'}
      tabIndex={selected ? 0 : -1}
      className={cx('kern-tabs__trigger', className)}
      onClick={handleClick}
    >
      {children}
    </button>
  );
});

TabsTrigger.displayName = 'TabsTrigger';

export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Value of the trigger that controls this panel. */
  value: string;
}

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { value, className, ...rest },
  ref,
) {
  const context = useTabsContext('TabsContent');
  const selected = context.value === value;

  return (
    <div
      {...rest}
      ref={ref}
      role="tabpanel"
      id={`${context.baseId}-panel-${value}`}
      aria-labelledby={`${context.baseId}-tab-${value}`}
      hidden={!selected}
      tabIndex={0}
      data-state={selected ? 'active' : 'inactive'}
      className={cx('kern-tabs__content', className)}
    />
  );
});

TabsContent.displayName = 'TabsContent';

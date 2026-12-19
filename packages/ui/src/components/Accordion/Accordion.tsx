'use client';

import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';

interface AccordionContextValue {
  type: 'single' | 'multiple';
  openValues: string[];
  toggle: (value: string) => void;
  disabled: boolean;
  baseId: string;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext(component: string): AccordionContextValue {
  const context = useContext(AccordionContext);
  if (!context) throw new Error(`Kern UI: <${component}> must be rendered inside <Accordion>.`);
  return context;
}

interface AccordionItemContextValue {
  value: string;
  open: boolean;
  disabled: boolean;
  triggerId: string;
  contentId: string;
}

const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

function useAccordionItemContext(component: string): AccordionItemContextValue {
  const context = useContext(AccordionItemContext);
  if (!context) {
    throw new Error(`Kern UI: <${component}> must be rendered inside <AccordionItem>.`);
  }
  return context;
}

interface AccordionBaseProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> {
  /** Allow the open item to be closed again in single mode. @default false */
  collapsible?: boolean;
  /** Disable every item in the accordion. */
  disabled?: boolean;
  children?: ReactNode;
}

export interface AccordionSingleProps extends AccordionBaseProps {
  /** Selection mode. `single` keeps at most one item open; `multiple` allows any number. @default 'single' */
  type?: 'single';
  /** Controlled open item value, or null when everything is closed. */
  value?: string | null;
  /** Initial open item value for an uncontrolled single accordion. */
  defaultValue?: string | null;
  /** Called with the open item value or null when an item is toggled. */
  onValueChange?: (value: string | null) => void;
}

export interface AccordionMultipleProps extends AccordionBaseProps {
  /** Selection mode. `multiple` allows any number of items to be open. */
  type: 'multiple';
  /** Controlled open item values. */
  value?: string[];
  /** Initial open item values for an uncontrolled multiple accordion. */
  defaultValue?: string[];
  /** Called with the next open item values when an item is toggled. */
  onValueChange?: (value: string[]) => void;
}

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps;

/**
 * Accordion stacks collapsible sections. In `single` mode at most one item is
 * open (set `collapsible` to allow closing it), while `multiple` mode toggles
 * items independently. Triggers are native buttons wired to their regions with
 * `aria-expanded` and `aria-controls`.
 */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(props, ref) {
  const {
    type = 'single',
    value,
    defaultValue,
    onValueChange,
    collapsible = false,
    disabled = false,
    className,
    children,
    ...rest
  } = props;
  const baseId = useId();
  const isControlled = value !== undefined;

  const [uncontrolled, setUncontrolled] = useState<string[]>(() => {
    if (type === 'multiple') return Array.isArray(defaultValue) ? defaultValue : [];
    return typeof defaultValue === 'string' ? [defaultValue] : [];
  });

  const openValues = useMemo<string[]>(() => {
    if (!isControlled) return uncontrolled;
    if (type === 'multiple') return Array.isArray(value) ? value : [];
    return typeof value === 'string' ? [value] : [];
  }, [isControlled, type, value, uncontrolled]);

  const context = useMemo<AccordionContextValue>(
    () => ({
      type,
      openValues,
      disabled,
      baseId,
      toggle: (itemValue) => {
        if (type === 'multiple') {
          const next = openValues.includes(itemValue)
            ? openValues.filter((entry) => entry !== itemValue)
            : [...openValues, itemValue];
          if (!isControlled) setUncontrolled(next);
          (onValueChange as ((next: string[]) => void) | undefined)?.(next);
          return;
        }
        const isOpen = openValues.includes(itemValue);
        if (isOpen) {
          if (!collapsible) return;
          if (!isControlled) setUncontrolled([]);
          (onValueChange as ((next: string | null) => void) | undefined)?.(null);
        } else {
          if (!isControlled) setUncontrolled([itemValue]);
          (onValueChange as ((next: string | null) => void) | undefined)?.(itemValue);
        }
      },
    }),
    [type, openValues, disabled, baseId, isControlled, collapsible, onValueChange],
  );

  return (
    <AccordionContext.Provider value={context}>
      <div
        ref={ref}
        className={cx('kern-accordion', className)}
        data-disabled={disabled || undefined}
        {...rest}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
});

Accordion.displayName = 'Accordion';

export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Unique value identifying this item to the accordion. */
  value: string;
  /** Disable this item only. */
  disabled?: boolean;
}

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(function AccordionItem(
  { value, disabled = false, className, children, ...rest },
  ref,
) {
  const accordion = useAccordionContext('AccordionItem');
  const open = accordion.openValues.includes(value);
  const isDisabled = accordion.disabled || disabled;

  const itemContext = useMemo<AccordionItemContextValue>(
    () => ({
      value,
      open,
      disabled: isDisabled,
      triggerId: `${accordion.baseId}-trigger-${value}`,
      contentId: `${accordion.baseId}-content-${value}`,
    }),
    [value, open, isDisabled, accordion.baseId],
  );

  return (
    <AccordionItemContext.Provider value={itemContext}>
      <div
        ref={ref}
        className={cx('kern-accordion__item', className)}
        data-state={open ? 'open' : 'closed'}
        data-disabled={isDisabled || undefined}
        {...rest}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
});

AccordionItem.displayName = 'AccordionItem';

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

export type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  function AccordionTrigger({ className, onClick, type, children, ...rest }, ref) {
    const accordion = useAccordionContext('AccordionTrigger');
    const item = useAccordionItemContext('AccordionTrigger');

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented || item.disabled) return;
      accordion.toggle(item.value);
    };

    return (
      <button
        {...rest}
        ref={ref}
        type={type ?? 'button'}
        id={item.triggerId}
        aria-expanded={item.open}
        aria-controls={item.contentId}
        disabled={item.disabled}
        data-state={item.open ? 'open' : 'closed'}
        className={cx('kern-accordion__trigger', className)}
        onClick={handleClick}
      >
        <span className="kern-accordion__trigger-label">{children}</span>
        <span className="kern-accordion__chevron" aria-hidden="true">
          <ChevronIcon />
        </span>
      </button>
    );
  },
);

AccordionTrigger.displayName = 'AccordionTrigger';

export type AccordionContentProps = HTMLAttributes<HTMLDivElement>;

export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  function AccordionContent({ className, children, ...rest }, ref) {
    const item = useAccordionItemContext('AccordionContent');

    return (
      <div
        {...rest}
        ref={ref}
        id={item.contentId}
        role="region"
        aria-labelledby={item.triggerId}
        hidden={!item.open}
        data-state={item.open ? 'open' : 'closed'}
        className={cx('kern-accordion__content', className)}
      >
        {children}
      </div>
    );
  },
);

AccordionContent.displayName = 'AccordionContent';

'use client';

import {
  cloneElement,
  forwardRef,
  isValidElement,
  version as reactVersion,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react';
import { composeRefs } from '../utils/composeRefs';

const REACT_MAJOR = Number.parseInt(reactVersion, 10);

type AnyProps = Record<string, unknown>;

export interface SlotProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  [key: string]: unknown;
}

/**
 * React 19 exposes `ref` as a regular prop, while React 18 keeps it on the
 * element itself and warns when `props.ref` is read. Pick the right source for
 * the installed major version instead of probing both.
 */
function getElementRef(element: ReactElement): Ref<unknown> | undefined {
  if (REACT_MAJOR >= 19) {
    return (element.props as { ref?: Ref<unknown> }).ref;
  }
  return (element as ReactElement & { ref?: Ref<unknown> }).ref;
}

function isEventKey(key: string): boolean {
  return (
    key.length > 2 && key.startsWith('on') && key.charCodeAt(2) >= 65 && key.charCodeAt(2) <= 90
  );
}

function mergeProps(slotProps: AnyProps, childProps: AnyProps): AnyProps {
  const merged: AnyProps = { ...slotProps };

  for (const key of Object.keys(childProps)) {
    const childValue = childProps[key];
    const slotValue = slotProps[key];

    if (key === 'className') {
      merged[key] = [slotValue, childValue].filter(Boolean).join(' ');
    } else if (key === 'style') {
      merged[key] = { ...(slotValue as object | undefined), ...(childValue as object | undefined) };
    } else if (
      isEventKey(key) &&
      typeof slotValue === 'function' &&
      typeof childValue === 'function'
    ) {
      const slotHandler = slotValue as (...args: unknown[]) => void;
      const childHandler = childValue as (...args: unknown[]) => void;
      merged[key] = (...args: unknown[]) => {
        slotHandler(...args);
        const event = args[0] as { defaultPrevented?: boolean } | undefined;
        if (!event?.defaultPrevented) childHandler(...args);
      };
    } else if (childValue !== undefined) {
      merged[key] = childValue;
    }
  }

  return merged;
}

/**
 * Renders its single child element with the slot's props merged in. Used to
 * implement the `asChild` pattern: a component keeps its behaviour and styles
 * while the consumer decides which element is rendered.
 */
export const Slot = forwardRef<HTMLElement, SlotProps>(function Slot(
  { children, ...slotProps },
  forwardedRef,
) {
  if (!isValidElement(children)) {
    throw new Error('Kern UI: <Slot> expects a single valid React element as its child.');
  }

  const child = children as ReactElement<AnyProps>;
  const merged = mergeProps(slotProps, child.props);
  merged.ref = composeRefs(getElementRef(child), forwardedRef);

  return cloneElement(child, merged);
});

Slot.displayName = 'Slot';

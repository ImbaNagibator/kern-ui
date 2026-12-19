import { createContext, useContext, useMemo } from 'react';

export interface FieldContextValue {
  controlId: string;
  describedBy: string | undefined;
  invalid: boolean;
  disabled: boolean;
  required: boolean;
}

/** @internal Shared between `Field` and the controls that read its state. */
export const FieldContext = createContext<FieldContextValue | null>(null);

/**
 * ARIA and identity props shared between a `Field` and the control it wraps.
 * Returned as a plain spreadable object; an empty object outside a `Field`.
 */
export interface FieldControlAriaProps {
  id?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
  disabled?: boolean;
  required?: boolean;
}

/** Reads the surrounding `Field` context. Returns `{}` when there is none. */
export function useFieldControl(): FieldControlAriaProps {
  const context = useContext(FieldContext);
  return useMemo<FieldControlAriaProps>(() => {
    if (!context) return {};
    return {
      id: context.controlId,
      'aria-describedby': context.describedBy,
      'aria-invalid': context.invalid ? true : undefined,
      disabled: context.disabled || undefined,
      required: context.required || undefined,
    };
  }, [context]);
}

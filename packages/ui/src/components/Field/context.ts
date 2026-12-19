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

/** @internal Shared between `FieldGroup` and the choice controls inside it. */
export const FieldGroupContext = createContext<FieldContextValue | null>(null);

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

/**
 * ARIA and state props shared between a `FieldGroup` and the controls inside
 * it. Groups have no single control, so there is no `id`.
 */
export interface FieldGroupControlProps {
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

/** Reads the surrounding `FieldGroup` context. Returns `{}` when there is none. */
export function useFieldGroupControl(): FieldGroupControlProps {
  const context = useContext(FieldGroupContext);
  return useMemo<FieldGroupControlProps>(() => {
    if (!context) return {};
    return {
      'aria-describedby': context.describedBy,
      'aria-invalid': context.invalid ? true : undefined,
      disabled: context.disabled || undefined,
      required: context.required || undefined,
    };
  }, [context]);
}

export interface ResolvedFieldState {
  id?: string;
  describedBy?: string;
  invalid: boolean;
  disabled: boolean;
  required: boolean;
}

export interface FieldStateOptions {
  id?: string;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';
}

/**
 * @internal Resolves the state of a control from its explicit props and the
 * surrounding `Field` / `FieldGroup`, with explicit props winning.
 */
export function useFieldState(options: FieldStateOptions): ResolvedFieldState {
  const field = useFieldControl();
  const group = useFieldGroupControl();
  const {
    id,
    invalid,
    disabled,
    required,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
  } = options;

  const describedByParts = [field['aria-describedby'], group['aria-describedby'], ariaDescribedBy];
  const describedBy = describedByParts.filter(Boolean).join(' ') || undefined;
  const isInvalid =
    invalid ??
    (ariaInvalid === true ||
      ariaInvalid === 'true' ||
      field['aria-invalid'] === true ||
      group['aria-invalid'] === true);

  return {
    id: id ?? field.id,
    describedBy,
    invalid: isInvalid,
    // A disabled FieldGroup renders a native disabled fieldset, which cannot be
    // re-enabled per control — so the group wins over explicit false values.
    disabled: group.disabled ?? disabled ?? field.disabled ?? false,
    required: required ?? field.required ?? group.required ?? false,
  };
}

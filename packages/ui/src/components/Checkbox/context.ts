import { createContext, useContext } from 'react';

export interface CheckboxGroupContextValue {
  value: string[];
  toggle: (value: string, checked: boolean) => void;
  name?: string;
}

/** @internal Selection state shared between `CheckboxGroup` and its `Checkbox` options. */
export const CheckboxGroupContext = createContext<CheckboxGroupContextValue | null>(null);

/** @internal Reads the surrounding `CheckboxGroup`. Returns `null` outside a group. */
export function useCheckboxGroupContext(): CheckboxGroupContextValue | null {
  return useContext(CheckboxGroupContext);
}

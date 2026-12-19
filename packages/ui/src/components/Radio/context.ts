import { createContext, useContext } from 'react';

export interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  select: (value: string) => void;
}

/** @internal Selection state shared between `RadioGroup` and its `Radio` options. */
export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/** @internal Reads the surrounding `RadioGroup`. Returns `null` outside a group. */
export function useRadioGroupContext(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}

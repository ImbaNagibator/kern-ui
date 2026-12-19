import { createContext, useContext } from 'react';

export interface ToggleGroupContextValue {
  type: 'single' | 'multiple';
  selected: string[];
  name: string | undefined;
  select: (value: string) => void;
}

/** @internal Selection state shared between `ToggleGroup` and its items. */
export const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

/** @internal Reads the surrounding `ToggleGroup`. Returns `null` outside a group. */
export function useToggleGroupContext(): ToggleGroupContextValue | null {
  return useContext(ToggleGroupContext);
}

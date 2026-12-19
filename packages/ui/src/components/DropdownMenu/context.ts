import { createContext, useContext, type RefObject } from 'react';
import type { Placement } from '../../primitives/floating';

export interface DropdownMenuContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  triggerId: string;
  contentId: string;
  placement: Placement;
  offset: number;
  padding: number;
  openFocusRef: { current: 'first' | 'last' | null };
}

export const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null);

export function useDropdownMenuContext(component: string): DropdownMenuContextValue {
  const context = useContext(DropdownMenuContext);
  if (!context) throw new Error(`Kern UI: <${component}> must be rendered inside <DropdownMenu>.`);
  return context;
}

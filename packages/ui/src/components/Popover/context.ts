import { createContext, useContext, type RefObject } from 'react';
import type { Placement } from '../../primitives/floating';

export interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  triggerId: string;
  contentId: string;
  placement: Placement;
  offset: number;
  padding: number;
}

export const PopoverContext = createContext<PopoverContextValue | null>(null);

export function usePopoverContext(component: string): PopoverContextValue {
  const context = useContext(PopoverContext);
  if (!context) throw new Error(`Kern UI: <${component}> must be rendered inside <Popover>.`);
  return context;
}

import { createContext, useContext, type RefObject } from 'react';
import type { Placement } from '../../primitives/floating';

export interface TooltipContextValue {
  open: boolean;
  show: (immediate?: boolean) => void;
  hide: (immediate?: boolean) => void;
  cancelTimers: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  contentId: string;
  placement: Placement;
  offset: number;
}

export const TooltipContext = createContext<TooltipContextValue | null>(null);

export function useTooltipContext(component: string): TooltipContextValue {
  const context = useContext(TooltipContext);
  if (!context) throw new Error(`Kern UI: <${component}> must be rendered inside <Tooltip>.`);
  return context;
}

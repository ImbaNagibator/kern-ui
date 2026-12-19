'use client';

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from 'react';
import {
  computePosition,
  type ComputePositionOptions,
  type ComputePositionResult,
} from './floating';

export interface UseFloatingOptions extends ComputePositionOptions {
  open: boolean;
}

export interface UseFloatingReturn {
  floatingRef: RefObject<HTMLDivElement | null>;
  /** Callback ref for the floating element. Put it on the floating panel. */
  setFloating: (node: HTMLDivElement | null) => void;
  /** The mounted floating element, or null before it enters the DOM. */
  floatingElement: HTMLDivElement | null;
  /** Inline styles to spread onto the floating element. Hidden until measured. */
  styles: CSSProperties;
  /** Recompute the position immediately — useful after content changes. */
  update: () => void;
  placement: ComputePositionOptions['placement'];
}

const HIDDEN_STYLE: CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  visibility: 'hidden',
};

/**
 * Positions a fixed floating element against an anchor: measures both rects,
 * recomputes on resize, capture-phase scroll and element size changes, and
 * returns inline styles ready for the floating panel. Safe during SSR and in
 * environments without ResizeObserver.
 */
export function useFloating(
  anchorRef: RefObject<HTMLElement | null>,
  options: UseFloatingOptions,
): UseFloatingReturn {
  const {
    open,
    placement = 'bottom',
    offset = 8,
    padding = 8,
    flip = true,
    shift = true,
    matchTriggerWidth = false,
  } = options;

  const floatingRef = useRef<HTMLDivElement | null>(null);
  const [floatingElement, setFloatingElement] = useState<HTMLDivElement | null>(null);
  const [result, setResult] = useState<ComputePositionResult | null>(null);

  const setFloating = useCallback((node: HTMLDivElement | null) => {
    floatingRef.current = node;
    setFloatingElement(node);
  }, []);

  const update = useCallback(() => {
    if (!open) return;
    if (typeof window === 'undefined') return;
    const anchor = anchorRef.current;
    const floating = floatingRef.current;
    if (!anchor || !floating) return;

    const anchorRect = anchor.getBoundingClientRect();
    const floatingRect = floating.getBoundingClientRect();
    const next = computePosition(
      { x: anchorRect.x, y: anchorRect.y, width: anchorRect.width, height: anchorRect.height },
      {
        x: floatingRect.x,
        y: floatingRect.y,
        width: floatingRect.width,
        height: floatingRect.height,
      },
      { width: window.innerWidth, height: window.innerHeight },
      { placement, offset, padding, flip, shift, matchTriggerWidth },
    );
    setResult(next);
  }, [open, anchorRef, placement, offset, padding, flip, shift, matchTriggerWidth]);

  useLayoutEffect(() => {
    if (!open) {
      setResult(null);
      return;
    }
    update();
    if (typeof window === 'undefined') return;
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update);
      if (anchorRef.current) observer.observe(anchorRef.current);
      if (floatingRef.current) observer.observe(floatingRef.current);
    }

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      observer?.disconnect();
    };
  }, [open, update, anchorRef, floatingElement]);

  const styles: CSSProperties = result
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        transform: `translate(${Math.round(result.x)}px, ${Math.round(result.y)}px)`,
        maxWidth: result.maxWidth,
        maxHeight: result.maxHeight,
        ...(result.width !== undefined ? { width: result.width } : {}),
      }
    : HIDDEN_STYLE;

  return { floatingRef, setFloating, floatingElement, styles, update, placement };
}

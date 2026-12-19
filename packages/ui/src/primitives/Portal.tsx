'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface PortalProps {
  children: ReactNode;
  /** Element to render into. Defaults to `document.body`. */
  container?: Element | null;
}

/**
 * Renders its children into a portal after mount, keeping overlays out of
 * `overflow: hidden` ancestors without breaking server rendering.
 */
export function Portal({ children, container }: PortalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  return createPortal(children, container ?? document.body);
}

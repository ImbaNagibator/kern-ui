/**
 * Pure floating positioning: no DOM access, so the geometry can be unit tested
 * with plain rectangles. `useFloating` feeds it real measurements.
 */

export type Side = 'top' | 'right' | 'bottom' | 'left';
export type Placement = Side | `${Side}-start` | `${Side}-end`;

export interface FloatingRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FloatingViewport {
  width: number;
  height: number;
}

export interface ComputePositionOptions {
  /** Preferred placement. @default 'bottom' */
  placement?: Placement;
  /** Gap between the anchor and the floating element in pixels. @default 8 */
  offset?: number;
  /** Minimum gap kept between the floating element and the viewport edges in pixels. @default 8 */
  padding?: number;
  /** Flip to the opposite side when the preferred side does not fit. @default true */
  flip?: boolean;
  /** Clamp along the cross axis so the element stays inside the viewport. @default true */
  shift?: boolean;
  /** Match the floating element's width to the anchor's width. */
  matchTriggerWidth?: boolean;
}

export interface ComputePositionResult {
  x: number;
  y: number;
  /** Final placement after flipping. */
  placement: Placement;
  side: Side;
  /** Available width before hitting the viewport padding. */
  maxWidth: number;
  /** Available height on the chosen side, useful as `max-height` for scrolling lists. */
  maxHeight: number;
  /** Anchor width when `matchTriggerWidth` is enabled, otherwise undefined. */
  width?: number;
}

const OPPOSITE: Record<Side, Side> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

function parsePlacement(placement: Placement): { side: Side; align: 'start' | 'center' | 'end' } {
  const [side, align] = placement.split('-') as [Side, 'start' | 'end' | undefined];
  return { side, align: align ?? 'center' };
}

function spaceFor(
  side: Side,
  anchor: FloatingRect,
  viewport: FloatingViewport,
  offset: number,
  padding: number,
): number {
  switch (side) {
    case 'top':
      return anchor.y - offset - padding;
    case 'bottom':
      return viewport.height - (anchor.y + anchor.height) - offset - padding;
    case 'left':
      return anchor.x - offset - padding;
    case 'right':
      return viewport.width - (anchor.x + anchor.width) - offset - padding;
  }
}

function requiredSpace(side: Side, width: number, height: number): number {
  return side === 'top' || side === 'bottom' ? height : width;
}

function place(
  side: Side,
  align: 'start' | 'center' | 'end',
  anchor: FloatingRect,
  width: number,
  height: number,
  offset: number,
): { x: number; y: number } {
  const crossX =
    align === 'start'
      ? anchor.x
      : align === 'end'
        ? anchor.x + anchor.width - width
        : anchor.x + (anchor.width - width) / 2;
  const crossY =
    align === 'start'
      ? anchor.y
      : align === 'end'
        ? anchor.y + anchor.height - height
        : anchor.y + (anchor.height - height) / 2;

  switch (side) {
    case 'top':
      return { x: crossX, y: anchor.y - height - offset };
    case 'bottom':
      return { x: crossX, y: anchor.y + anchor.height + offset };
    case 'left':
      return { x: anchor.x - width - offset, y: crossY };
    case 'right':
      return { x: anchor.x + anchor.width + offset, y: crossY };
  }
}

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes fixed-position coordinates for a floating element anchored to a
 * trigger. Handles twelve placements, flip on overflow, shift along the cross
 * axis and available space for scrollable lists.
 */
export function computePosition(
  anchor: FloatingRect,
  floating: FloatingRect,
  viewport: FloatingViewport,
  options: ComputePositionOptions = {},
): ComputePositionResult {
  const {
    placement: preferred = 'bottom',
    offset = 8,
    padding = 8,
    flip = true,
    shift = true,
    matchTriggerWidth = false,
  } = options;

  const { side: preferredSide } = parsePlacement(preferred);
  const parseAlign = parsePlacement(preferred).align;
  const width = matchTriggerWidth ? anchor.width : floating.width;
  const height = floating.height;

  let side = preferredSide;
  const preferredSpace = spaceFor(side, anchor, viewport, offset, padding);
  const preferredFits = preferredSpace >= requiredSpace(side, width, height);

  if (!preferredFits && flip) {
    const opposite = OPPOSITE[side];
    const oppositeSpace = spaceFor(opposite, anchor, viewport, offset, padding);
    const oppositeFits = oppositeSpace >= requiredSpace(opposite, width, height);
    if (oppositeFits) {
      side = opposite;
    } else if (oppositeSpace > preferredSpace) {
      // Neither side fits: flip only when the opposite side has more room.
      side = opposite;
    }
  }

  // A "bottom-start" flipped to the top stays start-aligned, which is what
  // users expect from anchored menus.
  const finalAlign: 'start' | 'center' | 'end' = parseAlign;
  const position = place(side, finalAlign, anchor, width, height, offset);

  const maxWidth = Math.max(0, viewport.width - padding * 2);
  const sideSpace = spaceFor(side, anchor, viewport, offset, padding);

  let x = position.x;
  let y = position.y;
  if (shift) {
    x = clamp(x, padding, viewport.width - width - padding);
    y = clamp(y, padding, viewport.height - height - padding);
  }

  return {
    x,
    y,
    placement: finalAlign === 'center' ? side : (`${side}-${finalAlign}` as Placement),
    side,
    maxWidth,
    maxHeight:
      side === 'top' || side === 'bottom'
        ? Math.max(0, sideSpace)
        : Math.max(0, viewport.height - padding * 2),
    ...(matchTriggerWidth ? { width } : {}),
  };
}

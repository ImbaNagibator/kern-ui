import { describe, expect, it } from 'vitest';
import { computePosition } from './floating';

const viewport = { width: 800, height: 600 };
const anchor = { x: 100, y: 200, width: 80, height: 30 };
const floating = { x: 0, y: 0, width: 120, height: 100 };

describe('computePosition', () => {
  it('places bottom-center by default with padding and offset', () => {
    const result = computePosition(anchor, floating, viewport);
    expect(result.side).toBe('bottom');
    expect(result.placement).toBe('bottom');
    expect(result.x).toBe(80);
    expect(result.y).toBe(238);
    expect(result.maxWidth).toBe(784);
    expect(result.maxHeight).toBe(600 - (200 + 30) - 8 - 8);
  });

  it('supports start and end alignment on every side', () => {
    expect(
      computePosition(anchor, floating, viewport, { placement: 'bottom-start' }),
    ).toMatchObject({
      x: 100,
      y: 238,
      placement: 'bottom-start',
    });
    expect(computePosition(anchor, floating, viewport, { placement: 'bottom-end' })).toMatchObject({
      x: 60,
      y: 238,
      placement: 'bottom-end',
    });
    expect(computePosition(anchor, floating, viewport, { placement: 'right-start' })).toMatchObject(
      {
        x: 188,
        y: 200,
        placement: 'right-start',
      },
    );
    const leftAnchor = { x: 300, y: 200, width: 80, height: 30 };
    expect(
      computePosition(leftAnchor, floating, viewport, { placement: 'left-end' }),
    ).toMatchObject({ x: 172, y: 130, placement: 'left-end' });
    expect(
      computePosition(leftAnchor, floating, viewport, { placement: 'left-end', shift: false }),
    ).toMatchObject({ x: 172, y: 130, placement: 'left-end' });
    // No room on the left: flips to the right side and keeps the end alignment.
    expect(computePosition(anchor, floating, viewport, { placement: 'left-end' })).toMatchObject({
      x: 188,
      y: 130,
      placement: 'right-end',
    });
  });

  it('flips to the opposite side when the preferred side does not fit', () => {
    const topAnchor = { x: 100, y: 20, width: 80, height: 30 };
    const result = computePosition(topAnchor, floating, viewport, {
      placement: 'top-start',
      offset: 8,
      padding: 8,
    });
    expect(result.side).toBe('bottom');
    expect(result.placement).toBe('bottom-start');
    expect(result.y).toBe(58);

    const bottomAnchor = { x: 100, y: 560, width: 80, height: 30 };
    const flipped = computePosition(bottomAnchor, floating, viewport, {
      placement: 'bottom',
      offset: 8,
      padding: 8,
    });
    expect(flipped.side).toBe('top');
    expect(flipped.y).toBe(452);
  });

  it('keeps the preferred side when flip is disabled', () => {
    const topAnchor = { x: 100, y: 20, width: 80, height: 30 };
    const result = computePosition(topAnchor, floating, viewport, {
      placement: 'top-start',
      flip: false,
    });
    expect(result.side).toBe('top');
    expect(result.placement).toBe('top-start');
  });

  it('picks the roomier side when neither side fits', () => {
    const smallViewport = { width: 300, height: 120 };
    const middleAnchor = { x: 100, y: 70, width: 60, height: 20 };
    const result = computePosition(middleAnchor, floating, smallViewport, {
      placement: 'bottom',
      offset: 8,
      padding: 8,
    });
    // Bottom space: 120 - 90 - 8 - 8 = 14; top space: 70 - 8 - 8 = 54.
    expect(result.side).toBe('top');
  });

  it('shifts along the cross axis to stay inside the viewport padding', () => {
    const edgeAnchor = { x: 760, y: 200, width: 30, height: 30 };
    const result = computePosition(edgeAnchor, floating, viewport, {
      placement: 'bottom-start',
      padding: 10,
    });
    expect(result.x).toBe(800 - 120 - 10);

    const leftEdge = { x: 0, y: 200, width: 30, height: 30 };
    const shifted = computePosition(leftEdge, floating, viewport, {
      placement: 'bottom',
      padding: 12,
      shift: false,
    });
    // Without shift, centered placement keeps its raw coordinate.
    expect(shifted.x).toBe(-45);
  });

  it('matches the trigger width and clamps horizontal sides into the viewport', () => {
    const result = computePosition(anchor, floating, viewport, {
      placement: 'bottom-start',
      matchTriggerWidth: true,
    });
    expect(result.width).toBe(80);
    expect(result.x).toBe(100);

    const rightAnchor = { x: 750, y: 200, width: 40, height: 30 };
    const side = computePosition(rightAnchor, floating, viewport, {
      placement: 'right-start',
      padding: 8,
    });
    // No room on the right: flips to the left, then shifts inside the viewport.
    expect(side.side).toBe('left');
    expect(side.x).toBeGreaterThanOrEqual(8);
  });

  it('reports vertical max-height for vertical placements', () => {
    const bottom = computePosition(anchor, floating, viewport, { placement: 'bottom' });
    expect(bottom.maxHeight).toBe(354);
    const left = computePosition(anchor, floating, viewport, { placement: 'left' });
    expect(left.maxHeight).toBe(584);
  });
});

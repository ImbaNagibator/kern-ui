import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders a span with neutral soft defaults, merges className and forwards its ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} className="custom">
        Active
      </Badge>,
    );

    const badge = screen.getByText('Active');
    expect(ref.current).toBe(badge);
    expect(badge.tagName).toBe('SPAN');
    expect(badge).toHaveClass('kern-badge', 'custom');
    expect(badge).toHaveAttribute('data-tone', 'neutral');
    expect(badge).toHaveAttribute('data-variant', 'soft');
    expect(badge).toHaveAttribute('data-size', 'md');
  });

  it('exposes tone, variant and size as data attributes', () => {
    render(
      <Badge tone="success" variant="solid" size="sm">
        Verified
      </Badge>,
    );

    const badge = screen.getByText('Verified');
    expect(badge).toHaveAttribute('data-tone', 'success');
    expect(badge).toHaveAttribute('data-variant', 'solid');
    expect(badge).toHaveAttribute('data-size', 'sm');
  });

  it('renders a decorative status dot that does not change the accessible name', () => {
    render(
      <Badge tone="warning" dot>
        Degraded
      </Badge>,
    );

    const badge = screen.getByText('Degraded');
    const dot = badge.querySelector('.kern-badge__dot');
    expect(dot).not.toBeNull();
    expect(dot).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a remove button only when onRemove is provided', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const { rerender } = render(<Badge>Filter</Badge>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(<Badge onRemove={onRemove}>Filter</Badge>);
    const button = screen.getByRole('button', { name: 'Remove' });
    expect(button).toHaveAttribute('type', 'button');
    await user.click(button);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('supports a custom label for the remove button', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(
      <Badge onRemove={onRemove} removeLabel="Remove filter: DNS">
        DNS
      </Badge>,
    );

    await user.click(screen.getByRole('button', { name: 'Remove filter: DNS' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});

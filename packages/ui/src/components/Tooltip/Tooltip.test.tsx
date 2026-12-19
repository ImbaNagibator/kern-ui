import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Tooltip, TooltipContent, TooltipTrigger } from './Tooltip';

function BasicTooltip({
  delayDuration = 0,
  closeDelay = 0,
}: {
  delayDuration?: number;
  closeDelay?: number;
}) {
  return (
    <Tooltip delayDuration={delayDuration} closeDelay={closeDelay}>
      <TooltipTrigger>Delete draft</TooltipTrigger>
      <TooltipContent>This action cannot be undone.</TooltipContent>
    </Tooltip>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe('Tooltip', () => {
  it('shows on hover and hides on unhover, linking the description through ARIA', async () => {
    const user = userEvent.setup();
    render(<BasicTooltip />);

    const trigger = screen.getByRole('button', { name: 'Delete draft' });
    expect(trigger).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    await user.hover(trigger);
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('This action cannot be undone.');
    expect(trigger).toHaveAttribute('aria-describedby', tooltip.id);
    expect(trigger).toHaveAccessibleDescription('This action cannot be undone.');

    await user.unhover(trigger);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger).not.toHaveAttribute('aria-describedby');
  });

  it('opens immediately on keyboard focus and hides on blur or Escape', async () => {
    const user = userEvent.setup();
    render(<BasicTooltip delayDuration={300} />);

    const trigger = screen.getByRole('button', { name: 'Delete draft' });
    await user.tab();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await user.tab({ shift: true });
    await user.tab();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.tab();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('waits for delayDuration before opening and closeDelay before hiding', () => {
    vi.useFakeTimers();
    render(<BasicTooltip delayDuration={300} closeDelay={100} />);

    const trigger = screen.getByRole('button', { name: 'Delete draft' });
    fireEvent.pointerOver(trigger);
    act(() => {
      vi.advanceTimersByTime(299);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.pointerOut(trigger);
    act(() => {
      vi.advanceTimersByTime(99);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('keeps the tooltip open while the pointer is over the content', () => {
    vi.useFakeTimers();
    render(<BasicTooltip delayDuration={0} closeDelay={100} />);

    const trigger = screen.getByRole('button', { name: 'Delete draft' });
    fireEvent.pointerOver(trigger);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    const tooltip = screen.getByRole('tooltip');
    fireEvent.pointerOut(trigger);
    fireEvent.pointerOver(tooltip);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    fireEvent.pointerOut(tooltip);
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('supports controlled open state and asChild triggers', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip open>
        <TooltipTrigger asChild>
          <a href="#help">Help</a>
        </TooltipTrigger>
        <TooltipContent closeOnEscape={false}>Docs link</TooltipContent>
      </Tooltip>,
    );

    const link = screen.getByRole('link', { name: 'Help' });
    expect(link).toHaveAccessibleDescription('Docs link');
    expect(screen.getByRole('tooltip')).toHaveTextContent('Docs link');

    await user.keyboard('{Escape}');
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });
});

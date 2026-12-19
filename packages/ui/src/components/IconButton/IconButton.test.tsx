import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconButton } from './IconButton';

function CloseIcon() {
  return <svg data-testid="close-icon" />;
}

describe('IconButton', () => {
  it('gets its accessible name from the label prop', () => {
    render(
      <IconButton label="Close dialog">
        <CloseIcon />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Close dialog' });
    expect(button).toHaveAttribute('aria-label', 'Close dialog');
    expect(button).toHaveClass('kern-button', 'kern-icon-button');
  });

  it('hides the icon from assistive technology', () => {
    render(
      <IconButton label="Close">
        <CloseIcon />
      </IconButton>,
    );

    const icon = screen.getByTestId('close-icon');
    expect(icon.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('forwards the ref, variant and size, and calls onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(
      <IconButton ref={ref} label="Close" variant="ghost" size="sm" onClick={onClick}>
        <CloseIcon />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Close' });
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute('data-variant', 'ghost');
    expect(button).toHaveAttribute('data-size', 'sm');

    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('replaces the icon with a spinner and announces the busy state while loading', () => {
    const { container } = render(
      <IconButton label="Close" loading>
        <CloseIcon />
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Close' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelector('.kern-spinner')).toBeInTheDocument();
    expect(screen.queryByTestId('close-icon')).not.toBeInTheDocument();
  });
});

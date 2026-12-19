import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders a native button with type="button" by default', () => {
    render(<Button>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-variant', 'solid');
    expect(button).toHaveAttribute('data-size', 'md');
  });

  it('respects an explicit type and forwards native attributes', () => {
    render(
      <Button type="submit" name="action" value="save" form="settings">
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('name', 'action');
    expect(button).toHaveAttribute('value', 'save');
    expect(button).toHaveAttribute('form', 'settings');
  });

  it('forwards the ref to the underlying button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save</Button>);

    expect(ref.current).toBe(screen.getByRole('button', { name: 'Save' }));
  });

  it('calls onClick when pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows a spinner, marks itself busy and blocks clicks while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(
      <Button loading onClick={onClick} leftIcon={<svg data-testid="icon" />}>
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('data-loading', 'true');
    expect(container.querySelector('.kern-spinner')).toBeInTheDocument();
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();

    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders decorative left and right icons hidden from assistive technology', () => {
    render(
      <Button leftIcon={<svg data-testid="left" />} rightIcon={<svg data-testid="right" />}>
        Continue
      </Button>,
    );

    const left = screen.getByTestId('left');
    const right = screen.getByTestId('right');
    expect(left.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(right.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(left.closest('.kern-button__icon')).not.toBeNull();
  });

  it('applies variant, size, fullWidth and custom class names', () => {
    render(
      <Button variant="outline" size="lg" fullWidth className="my-button">
        Wide
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Wide' });
    expect(button).toHaveClass('kern-button', 'my-button');
    expect(button).toHaveAttribute('data-variant', 'outline');
    expect(button).toHaveAttribute('data-size', 'lg');
    expect(button).toHaveAttribute('data-full-width', 'true');
  });

  describe('asChild', () => {
    it('renders the child element with button styles and composed handlers', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      const childClick = vi.fn();
      render(
        <Button asChild variant="outline" onClick={onClick}>
          <a href="#docs" onClick={childClick}>
            Docs
          </a>
        </Button>,
      );

      const link = screen.getByRole('link', { name: 'Docs' });
      expect(link.tagName).toBe('A');
      expect(link).toHaveClass('kern-button');
      expect(link).toHaveAttribute('data-variant', 'outline');

      await user.click(link);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(childClick).toHaveBeenCalledTimes(1);
    });

    it('merges class names and forwards the ref to the child element', () => {
      const ref = createRef<HTMLButtonElement>();
      render(
        <Button asChild className="from-parent">
          <a href="#docs" className="from-child" ref={ref as never}>
            Docs
          </a>
        </Button>,
      );

      const link = screen.getByRole('link', { name: 'Docs' });
      expect(link).toHaveClass('kern-button', 'from-parent', 'from-child');
      expect(ref.current).toBe(link);
    });

    it('blocks activation of the child while disabled or loading', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      const childClick = vi.fn();
      render(
        <Button asChild disabled onClick={onClick}>
          <a href="#docs" onClick={childClick}>
            Docs
          </a>
        </Button>,
      );

      const link = screen.getByRole('link', { name: 'Docs' });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).not.toHaveAttribute('disabled');

      await user.click(link);
      expect(onClick).toHaveBeenCalledTimes(1);
      expect(childClick).not.toHaveBeenCalled();
      expect(link).toHaveFocus();
    });

    it('respects preventDefault from the parent handler', async () => {
      const user = userEvent.setup();
      const childClick = vi.fn();
      render(
        <Button
          asChild
          onClick={(event) => {
            event.preventDefault();
          }}
        >
          <a href="#docs" onClick={childClick}>
            Docs
          </a>
        </Button>,
      );

      await user.click(screen.getByRole('link', { name: 'Docs' }));
      expect(childClick).not.toHaveBeenCalled();
    });
  });
});

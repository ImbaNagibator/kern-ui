import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Popover, PopoverContent, PopoverTrigger } from './Popover';

function BasicPopover() {
  return (
    <Popover>
      <PopoverTrigger>Filters</PopoverTrigger>
      <PopoverContent>
        <label>
          Search filters
          <input aria-label="Filter text" />
        </label>
      </PopoverContent>
    </Popover>
  );
}

describe('Popover', () => {
  it('opens a dialog from the trigger, focuses content and toggles aria state', async () => {
    const user = userEvent.setup();
    render(<BasicPopover />);

    const trigger = screen.getByRole('button', { name: 'Filters' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(trigger);
    const dialog = screen.getByRole('dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls', dialog.id);
    expect(screen.getByLabelText('Filter text')).toHaveFocus();
    expect(dialog).toHaveStyle({ position: 'fixed' });

    await user.click(trigger);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<BasicPopover />);

    const trigger = screen.getByRole('button', { name: 'Filters' });
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes on a pointer press outside but ignores clicks inside', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <button type="button">Outside</button>
        <BasicPopover />
      </div>,
    );

    await user.click(screen.getByRole('button', { name: 'Filters' }));
    const input = screen.getByLabelText('Filter text');
    await user.click(input);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('respects closeOnEscape={false} and closeOnOutsideClick={false}', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <button type="button">Outside</button>
        <Popover defaultOpen>
          <PopoverTrigger>Filters</PopoverTrigger>
          <PopoverContent closeOnEscape={false} closeOnOutsideClick={false}>
            Content
          </PopoverContent>
        </Popover>
      </div>,
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await user.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('supports controlled open state through onOpenChange', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Popover
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        >
          <PopoverTrigger>Controlled</PopoverTrigger>
          <PopoverContent>Controlled content</PopoverContent>
        </Popover>
      );
    }

    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Controlled' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole('dialog')).toHaveTextContent('Controlled content');

    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('supports asChild triggers and forwards refs to the content', async () => {
    const user = userEvent.setup();
    const contentRef = createRef<HTMLDivElement>();
    render(
      <Popover>
        <PopoverTrigger asChild>
          <a href="#filters">Open filters</a>
        </PopoverTrigger>
        <PopoverContent ref={contentRef}>Filter body</PopoverContent>
      </Popover>,
    );

    const link = screen.getByRole('link', { name: 'Open filters' });
    expect(link).toHaveAttribute('aria-haspopup', 'dialog');
    await user.click(link);
    expect(screen.getByRole('dialog')).toBe(contentRef.current);
  });

  it('merges a custom className and style on the content', async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent className="custom" style={{ width: 240 }}>
          Body
        </PopoverContent>
      </Popover>,
    );

    await user.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveClass('kern-popover', 'custom');
    expect(dialog).toHaveStyle({ width: '240px' });
  });
});

import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './Dialog';

function BasicDialog() {
  return (
    <Dialog>
      <DialogTrigger>Rename workspace</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename workspace</DialogTitle>
          <DialogDescription>Everyone in the workspace will see the new name.</DialogDescription>
        </DialogHeader>
        <input aria-label="Workspace name" defaultValue="Acme" />
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

describe('Dialog', () => {
  it('opens a modal dialog with ARIA wiring, focuses inside and locks scroll', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    const trigger = screen.getByRole('button', { name: 'Rename workspace' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(trigger);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls', dialog.id);
    expect(dialog).toHaveAccessibleName('Rename workspace');
    expect(dialog).toHaveAccessibleDescription('Everyone in the workspace will see the new name.');
    expect(screen.getByLabelText('Workspace name')).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('traps Tab focus inside the content', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);
    await user.click(screen.getByRole('button', { name: 'Rename workspace' }));

    const input = screen.getByLabelText('Workspace name');
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    const close = screen.getByRole('button', { name: 'Close' });
    expect(input).toHaveFocus();

    await user.tab();
    expect(cancel).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab();
    expect(input).toHaveFocus();

    await user.tab({ shift: true });
    expect(close).toHaveFocus();
  });

  it('closes on Escape and restores focus and scroll', async () => {
    const user = userEvent.setup();
    render(<BasicDialog />);

    const trigger = screen.getByRole('button', { name: 'Rename workspace' });
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(document.body.style.overflow).toBe('');
  });

  it('closes from the overlay, the close button and DialogClose', async () => {
    const user = userEvent.setup();
    const { container } = render(<BasicDialog />);
    const trigger = screen.getByRole('button', { name: 'Rename workspace' });

    await user.click(trigger);
    await user.click(container.ownerDocument.querySelector('.kern-dialog__overlay') as HTMLElement);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('supports showCloseButton={false}, custom closeLabel and aria-label', async () => {
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent aria-label="Quick note" closeLabel="Dismiss dialog">
          Body
        </DialogContent>
      </Dialog>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Quick note' });
    expect(dialog).toHaveAccessibleName('Quick note');
    expect(screen.getByRole('button', { name: 'Dismiss dialog' })).toBeInTheDocument();

    const { unmount } = render(
      <Dialog defaultOpen>
        <DialogTrigger>Other</DialogTrigger>
        <DialogContent showCloseButton={false} aria-label="No close">
          Body
        </DialogContent>
      </Dialog>,
    );
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
    unmount();
    await user.keyboard('{Escape}');
  });

  it('supports controlled open state through onOpenChange', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Dialog
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        >
          <DialogTrigger>Controlled</DialogTrigger>
          <DialogContent>
            <DialogTitle>Controlled dialog</DialogTitle>
            <DialogClose>Done</DialogClose>
          </DialogContent>
        </Dialog>
      );
    }

    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Controlled' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole('dialog', { name: 'Controlled dialog' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('forwards refs, supports asChild triggers and skips outside dismissal when configured', async () => {
    const user = userEvent.setup();
    const contentRef = createRef<HTMLDivElement>();
    render(
      <Dialog defaultOpen>
        <DialogTrigger asChild>
          <a href="#dialog">Open dialog</a>
        </DialogTrigger>
        <DialogContent
          ref={contentRef}
          closeOnEscape={false}
          closeOnOutsideClick={false}
          aria-label="Sticky"
        >
          Sticky body
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByRole('dialog')).toBe(contentRef.current);
    await user.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open dialog' })).toHaveAttribute(
      'aria-haspopup',
      'dialog',
    );
  });
});
